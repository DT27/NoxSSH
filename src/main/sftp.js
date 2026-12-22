const path = require('path');
const ssh = require('./ssh');

/** Guard against symlink loops when walking or deleting a remote tree. */
const MAX_DEPTH = 64;

/** Resolving every symlink in a huge directory would stall the listing. */
const MAX_SYMLINK_RESOLVES = 250;

/* ------------------------------------------------------------------ *
 * Session handle
 * ------------------------------------------------------------------ */

/**
 * Open the SFTP subsystem for a tab, reusing the existing channel. The handle
 * is cleared when the channel dies so the next call transparently reopens it
 * rather than handing out a dead one.
 */
function init(tabId) {
    return new Promise((resolve) => {
        const session = ssh.sessions.get(tabId);
        if (!session?.client) {
            resolve({ success: false, message: 'No SSH connection found' });
            return;
        }
        if (session.sftp) {
            resolve({ success: true });
            return;
        }
        if (session.sftpOpening) {
            // A second view asked while the first request was still in flight.
            session.sftpOpening.then(resolve);
            return;
        }

        session.sftpOpening = new Promise((settle) => {
            session.client.sftp((err, sftp) => {
                session.sftpOpening = null;

                if (err) {
                    settle({ success: false, message: err.message });
                    return;
                }

                const forget = () => {
                    if (session.sftp === sftp) session.sftp = null;
                };
                sftp.on('close', forget);
                sftp.on('end', forget);
                sftp.on('error', forget);

                // Attached to the session so teardown closes it with the connection.
                session.sftp = sftp;
                settle({ success: true });
            });
        });

        session.sftpOpening.then(resolve);
    });
}

function close(tabId) {
    const session = ssh.sessions.get(tabId);
    if (session?.sftp) {
        const handle = session.sftp;
        session.sftp = null;
        try {
            handle.end();
        } catch {
            // Already torn down with the connection.
        }
    }
    return { success: true };
}

function handleFor(tabId) {
    return ssh.sessions.get(tabId)?.sftp || null;
}

/**
 * Run an sftp call, reopening the subsystem if the channel went away since the
 * view last touched it. Every operation funnels through here so a dropped
 * channel surfaces as one retry rather than an error in the UI.
 */
async function withSftp(tabId, fn) {
    let sftp = handleFor(tabId);

    if (!sftp) {
        const opened = await init(tabId);
        if (!opened.success) return opened;
        sftp = handleFor(tabId);
        if (!sftp) return { success: false, message: 'SFTP is not available' };
    }

    return new Promise((resolve) => {
        try {
            const pending = fn(sftp, resolve);
            // `fn` is usually async: a rejection inside it would otherwise be
            // an unhandled promise and this outer promise would never settle,
            // leaving the IPC call (and the view waiting on it) hanging.
            if (pending && typeof pending.catch === 'function') {
                pending.catch((error) => resolve({
                    success: false,
                    message: error?.message || 'SFTP operation failed',
                }));
            }
        } catch (error) {
            resolve({ success: false, message: error.message });
        }
    });
}

/** Promise form of a node-style sftp method, rejecting on error. */
function call(sftp, method, ...args) {
    return new Promise((resolve, reject) => {
        sftp[method](...args, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
}

/* ------------------------------------------------------------------ *
 * Attribute helpers
 * ------------------------------------------------------------------ */

const S_IFMT = 0o170000;
const S_IFDIR = 0o040000;
const S_IFLNK = 0o120000;

const isDirMode = (mode) => (mode & S_IFMT) === S_IFDIR;
const isLinkMode = (mode) => (mode & S_IFMT) === S_IFLNK;

/**
 * Serialise ssh2 attrs for IPC. `isDirectory()` and friends are methods, so the
 * flags have to be flattened here, since they would not survive structured cloning.
 */
function toEntry(name, attrs) {
    const mode = attrs.mode || 0;
    return {
        name,
        size: attrs.size || 0,
        mode,
        permissions: mode & 0o7777,
        isDirectory: isDirMode(mode),
        isSymlink: isLinkMode(mode),
        modifyTime: (attrs.mtime || 0) * 1000,
        accessTime: (attrs.atime || 0) * 1000,
        uid: attrs.uid ?? null,
        gid: attrs.gid ?? null,
    };
}

/* ------------------------------------------------------------------ *
 * Listing
 * ------------------------------------------------------------------ */

/**
 * Directory listing. `readdir` reports symlinks themselves, not their targets,
 * so a link to a directory would otherwise be undecidable. Each one is
 * followed here to fill in `linkTarget` and `targetIsDirectory`, which is what
 * lets the UI navigate into it.
 */
function list(tabId, remotePath) {
    return withSftp(tabId, async (sftp, resolve) => {
        let entries;
        try {
            entries = await call(sftp, 'readdir', remotePath);
        } catch (error) {
            resolve({ success: false, message: error.message });
            return;
        }

        const files = entries.map(item => toEntry(item.filename, item.attrs));

        const links = files.filter(f => f.isSymlink).slice(0, MAX_SYMLINK_RESOLVES);
        await Promise.all(links.map(async (link) => {
            const full = path.posix.join(remotePath, link.name);
            try {
                link.linkTarget = await call(sftp, 'readlink', full);
            } catch {
                // Unreadable link, so leave the target blank.
            }
            try {
                const target = await call(sftp, 'stat', full);
                link.targetIsDirectory = isDirMode(target.mode || 0);
                link.size = target.size || 0;
            } catch {
                // Broken link: it stays a symlink with no resolved target.
                link.broken = true;
            }
        }));

        resolve({ success: true, files, path: remotePath });
    });
}

function home(tabId) {
    return withSftp(tabId, (sftp, resolve) => {
        sftp.realpath('.', (err, absolutePath) => {
            if (err) resolve({ success: false, path: '/', message: err.message });
            else resolve({ success: true, path: absolutePath });
        });
    });
}

/** Resolve `~`, `..` and relative input from the path bar into a real path. */
function realpath(tabId, remotePath) {
    return withSftp(tabId, (sftp, resolve) => {
        sftp.realpath(remotePath, (err, absolutePath) => {
            if (err) resolve({ success: false, message: err.message });
            else resolve({ success: true, path: absolutePath });
        });
    });
}

function stat(tabId, remotePath, { follow = true } = {}) {
    return withSftp(tabId, (sftp, resolve) => {
        sftp[follow ? 'stat' : 'lstat'](remotePath, (err, attrs) => {
            if (err) {
                resolve({ success: false, message: err.message });
                return;
            }
            resolve({ success: true, stats: toEntry(path.posix.basename(remotePath), attrs) });
        });
    });
}

/* ------------------------------------------------------------------ *
 * Mutations
 * ------------------------------------------------------------------ */

/** `mkdir -p`: walks down from the first missing ancestor. */
async function mkdirRecursive(sftp, remotePath) {
    const segments = remotePath.split('/').filter(Boolean);
    const absolute = remotePath.startsWith('/');
    let current = absolute ? '' : '.';

    for (const segment of segments) {
        current = current === '' ? `/${segment}` : `${current}/${segment}`;
        try {
            const attrs = await call(sftp, 'stat', current);
            if (!isDirMode(attrs.mode || 0)) {
                throw new Error(`${current} exists and is not a directory`);
            }
        } catch (error) {
            if (error.message.includes('is not a directory')) throw error;
            await call(sftp, 'mkdir', current);
        }
    }
}

function mkdir(tabId, remotePath) {
    return withSftp(tabId, async (sftp, resolve) => {
        try {
            await mkdirRecursive(sftp, remotePath);
            resolve({ success: true });
        } catch (error) {
            resolve({ success: false, message: error.message });
        }
    });
}

function createFile(tabId, remotePath) {
    return withSftp(tabId, async (sftp, resolve) => {
        try {
            // 'wx' fails if it already exists, so this can never blank a file.
            const handle = await call(sftp, 'open', remotePath, 'wx');
            await call(sftp, 'close', handle);
            resolve({ success: true });
        } catch (error) {
            resolve({ success: false, message: error.message });
        }
    });
}

function rename(tabId, oldPath, newPath) {
    return withSftp(tabId, async (sftp, resolve) => {
        try {
            await call(sftp, 'rename', oldPath, newPath);
            resolve({ success: true });
        } catch (error) {
            resolve({ success: false, message: error.message });
        }
    });
}

function chmod(tabId, remotePath, mode, { recursive = false } = {}) {
    return withSftp(tabId, async (sftp, resolve) => {
        try {
            if (recursive) {
                await chmodTree(sftp, remotePath, mode, 0);
            } else {
                await call(sftp, 'chmod', remotePath, mode);
            }
            resolve({ success: true });
        } catch (error) {
            resolve({ success: false, message: error.message });
        }
    });
}

async function chmodTree(sftp, remotePath, mode, depth) {
    if (depth > MAX_DEPTH) throw new Error('Directory nesting is too deep');

    const attrs = await call(sftp, 'lstat', remotePath);
    if (isLinkMode(attrs.mode || 0)) return; // Never follow links when recursing.

    await call(sftp, 'chmod', remotePath, mode);

    if (!isDirMode(attrs.mode || 0)) return;

    const entries = await call(sftp, 'readdir', remotePath);
    for (const entry of entries) {
        await chmodTree(sftp, path.posix.join(remotePath, entry.filename), mode, depth + 1);
    }
}

/**
 * Delete a path. Directories are emptied depth-first, because plain `rmdir` fails on
 * anything non-empty, which is what made the old delete silently useless.
 * Symlinks are unlinked, never followed.
 */
async function removeTree(sftp, remotePath, depth) {
    if (depth > MAX_DEPTH) throw new Error('Directory nesting is too deep');

    const attrs = await call(sftp, 'lstat', remotePath);

    if (isLinkMode(attrs.mode || 0) || !isDirMode(attrs.mode || 0)) {
        await call(sftp, 'unlink', remotePath);
        return;
    }

    const entries = await call(sftp, 'readdir', remotePath);
    for (const entry of entries) {
        await removeTree(sftp, path.posix.join(remotePath, entry.filename), depth + 1);
    }
    await call(sftp, 'rmdir', remotePath);
}

/**
 * Collect every path under `root` in deletion order (children before their
 * parent) so a recursive delete can report progress against a known total.
 */
async function collectTree(sftp, remotePath, depth, out) {
    if (depth > MAX_DEPTH) throw new Error('Directory nesting is too deep');

    const attrs = await call(sftp, 'lstat', remotePath);
    const isDir = !isLinkMode(attrs.mode || 0) && isDirMode(attrs.mode || 0);

    if (isDir) {
        const entries = await call(sftp, 'readdir', remotePath);
        for (const entry of entries) {
            await collectTree(sftp, path.posix.join(remotePath, entry.filename), depth + 1, out);
        }
    }
    out.push({ path: remotePath, isDir });
}

/** Delete many paths, reporting each failure instead of stopping at the first. */
function remove(tabId, remotePaths, { onProgress } = {}) {
    return withSftp(tabId, async (sftp, resolve) => {
        const targets = Array.isArray(remotePaths) ? remotePaths : [remotePaths];
        const errors = [];
        const report = (done, total, name) => {
            if (typeof onProgress === 'function') onProgress({ done, total, name });
        };

        // Walk first so the progress bar has a real total; otherwise a huge
        // folder would sit silent while it is emptied.
        const plan = [];
        for (const target of targets) {
            try {
                await collectTree(sftp, target, 0, plan);
            } catch (error) {
                errors.push(`${path.posix.basename(target)}: ${error.message}`);
            }
        }

        const total = plan.length;
        let done = 0;
        report(0, total, path.posix.basename(targets[0] || ''));

        for (const item of plan) {
            try {
                if (item.isDir) await call(sftp, 'rmdir', item.path);
                else await call(sftp, 'unlink', item.path);
            } catch (error) {
                errors.push(`${path.posix.basename(item.path)}: ${error.message}`);
            }
            done += 1;
            report(done, total, path.posix.basename(item.path));
        }

        resolve(errors.length
            ? { success: false, message: errors.join('; '), deleted: targets.length - errors.length }
            : { success: true, deleted: targets.length });
    });
}

/* ------------------------------------------------------------------ *
 * Remote-to-remote copy / move
 * ------------------------------------------------------------------ */

const shellQuote = (value) => `'${String(value).replace(/'/g, `'\\''`)}'`;

/**
 * Copy one path server-side with `cp`, so the bytes never travel to this
 * machine. Resolves null when there is no usable exec channel, which sends the
 * caller to the streaming fallback; a string is the error `cp` reported.
 */
function execCopy(tabId, source, destination, onOutput) {
    return new Promise((resolve) => {
        const client = ssh.sessions.get(tabId)?.client;
        if (!client) {
            resolve(null);
            return;
        }

        // -v lists every copied entry on stdout so progress can be counted.
        const command = `cp -a -v -- ${shellQuote(source)} ${shellQuote(destination)}`;

        let settled = false;
        const settle = (value) => {
            if (settled) return;
            settled = true;
            resolve(value);
        };

        // A wedged exec must not hang the copy forever.
        const timer = setTimeout(() => settle(null), 30000);

        try {
            client.exec(command, (err, stream) => {
                if (err) {
                    clearTimeout(timer);
                    settle(null);
                    return;
                }

                let stderr = '';
                if (typeof onOutput === 'function') {
                    stream.on('data', (data) => {
                        const lines = data.toString().split(/\r?\n/).filter(Boolean);
                        if (lines.length > 0) onOutput(lines.length);
                    });
                }
                stream.stderr.on('data', (data) => { stderr += data.toString(); });
                stream.on('close', (code) => {
                    clearTimeout(timer);
                    if (code === 0) {
                        settle(true);
                        return;
                    }
                    // 127 is "command not found": the server has no `cp`, so the
                    // streaming fallback is the right answer, not an error.
                    settle(code === 127 ? null : (stderr.trim() || `cp exited with ${code}`));
                });
            });
        } catch {
            // A synchronously failing exec channel falls back to streaming.
            clearTimeout(timer);
            settle(null);
        }
    });
}

/** Free name in `dir` for `name`, appending " (2)", " (3)" … as needed. */
async function uniqueRemoteName(sftp, dir, name) {
    const extension = path.posix.extname(name);
    const stem = extension ? name.slice(0, -extension.length) : name;

    let candidate = path.posix.join(dir, name);
    for (let index = 2; index < 1000; index++) {
        try {
            await call(sftp, 'lstat', candidate);
        } catch {
            return candidate; // Nothing there, so the name is free.
        }
        candidate = path.posix.join(dir, `${stem} (${index})${extension}`);
    }
    throw new Error('Could not find a free filename');
}

/** Tally the entries and bytes under `remotePath` for copy progress. */
async function measureTree(sftp, remotePath, depth, acc) {
    if (depth > MAX_DEPTH) return;

    const attrs = await call(sftp, 'lstat', remotePath);
    acc.entries += 1;

    if (isLinkMode(attrs.mode || 0)) return;

    if (isDirMode(attrs.mode || 0)) {
        const entries = await call(sftp, 'readdir', remotePath);
        for (const entry of entries) {
            await measureTree(sftp, path.posix.join(remotePath, entry.filename), depth + 1, acc);
        }
        return;
    }

    acc.bytes += attrs.size || 0;
}

/** Last resort when the server has no usable shell: pull each file through us. */
async function streamCopy(sftp, source, destination, depth, onBytes) {
    if (depth > MAX_DEPTH) throw new Error('Directory nesting is too deep');

    const attrs = await call(sftp, 'lstat', source);

    if (isLinkMode(attrs.mode || 0)) {
        const target = await call(sftp, 'readlink', source);
        await call(sftp, 'symlink', target, destination);
        return;
    }

    if (isDirMode(attrs.mode || 0)) {
        await mkdirRecursive(sftp, destination);
        const entries = await call(sftp, 'readdir', source);
        for (const entry of entries) {
            await streamCopy(
                sftp,
                path.posix.join(source, entry.filename),
                path.posix.join(destination, entry.filename),
                depth + 1,
                onBytes
            );
        }
        await call(sftp, 'chmod', destination, (attrs.mode || 0) & 0o7777).catch(() => {});
        return;
    }

    await new Promise((resolve, reject) => {
        const read = sftp.createReadStream(source);
        const write = sftp.createWriteStream(destination, { mode: (attrs.mode || 0) & 0o7777 });

        let settled = false;
        const settle = (error) => {
            if (settled) return;
            settled = true;
            if (error) reject(error);
            else resolve();
        };

        if (typeof onBytes === 'function') {
            read.on('data', (chunk) => onBytes(chunk.length));
        }
        read.on('error', (error) => { write.destroy(); settle(error); });
        write.on('error', (error) => { read.destroy(); settle(error); });
        // 'finish' fires once every byte is handed to the write stream, 'close'
        // is the final teardown. Listening to both means a version that does
        // not emit 'close' (or a stream destroyed after finish) still settles
        // instead of stranding the copy and the view waiting on it.
        write.on('finish', () => settle());
        write.on('close', () => settle());
        read.pipe(write);
    });
}

/**
 * Copy or move entries into a directory on the same host.
 *
 * Names that would collide are given a " (2)" suffix rather than overwriting:
 * a paste is not worth losing a file over, and it is what makes "Duplicate"
 * work when the source already sits in the destination.
 *
 * Copies go through the server's own `cp` where possible, so the bytes never
 * make the round trip to this machine; the SFTP-only fallback does.
 */
function transferRemote(tabId, sources, destinationDir, { move = false, onProgress } = {}) {
    // A hard deadline so a wedged SFTP channel or stream cannot leave the
    // caller waiting forever without a refresh or an error to show.
    return new Promise((resolve) => {
        let settled = false;
        const finish = (value) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            resolve(value);
        };
        const timer = setTimeout(() => finish({ success: false, message: 'Copy timed out' }), 60000);

        withSftp(tabId, async (sftp, innerResolve) => {
        const errors = [];
        const copiedForMove = [];
        // Names actually written into the destination, so the view can reveal
        // what an operation produced (a renamed copy, a duplicate, …).
        const created = [];

        const report = (done, total, name) => {
            if (typeof onProgress === 'function') onProgress({ done, total, name });
        };

        // Measure the sources first so the copy can report a real percentage.
        const measured = { entries: 0, bytes: 0 };
        for (const source of sources) {
            try {
                await measureTree(sftp, source, 0, measured);
            } catch {
                // Unreadable source: the copy step below reports the error.
            }
        }
        const totalEntries = measured.entries;
        const totalBytes = measured.bytes;
        const firstSourceName = path.posix.basename(sources[0] || '');
        report(0, totalBytes > 0 ? totalBytes : totalEntries, firstSourceName);

        let doneEntries = 0;
        let doneBytes = 0;
        const advance = (name) => {
            if (totalBytes > 0) report(Math.min(doneBytes, totalBytes), totalBytes, name);
            else report(Math.min(doneEntries, totalEntries), totalEntries, name);
        };

        for (const source of sources) {
            const name = path.posix.basename(source);

            if (move && path.posix.dirname(source) === destinationDir) {
                continue; // Already where it is being dropped.
            }

            let destination;
            try {
                destination = await uniqueRemoteName(sftp, destinationDir, name);
            } catch (error) {
                errors.push(`${name}: ${error.message}`);
                continue;
            }

            if (move) {
                try {
                    await call(sftp, 'rename', source, destination);
                    created.push(path.posix.basename(destination));
                    doneEntries += 1;
                    advance(name);
                    continue;
                } catch {
                    // Cross-device, or a server without atomic rename, so fall
                    // through and copy it, then delete the original.
                }
            }

            const result = await execCopy(tabId, source, destination, (lines) => {
                doneEntries += lines;
                advance(name);
            });

            if (result === true) {
                copiedForMove.push(source);
                created.push(path.posix.basename(destination));
                doneEntries += 1;
                advance(name);
                continue;
            }
            if (typeof result === 'string') {
                errors.push(`${name}: ${result}`);
                continue;
            }

            try {
                await streamCopy(sftp, source, destination, 0, (bytes) => {
                    doneBytes += bytes;
                    advance(name);
                });
                copiedForMove.push(source);
                created.push(path.posix.basename(destination));
                doneEntries += 1;
                advance(name);
            } catch (error) {
                errors.push(`${name}: ${error.message}`);
            }
        }

        // Only originals that actually made it across are removed.
        if (move) {
            for (const source of copiedForMove) {
                try {
                    await removeTree(sftp, source, 0);
                } catch (error) {
                    errors.push(`${path.posix.basename(source)}: copied but not removed (${error.message})`);
                }
            }
        }

        innerResolve(errors.length
            ? { success: false, message: errors.join('; '), created }
            : { success: true, created });
        }).then(finish, (error) => finish({ success: false, message: error?.message || 'Copy failed' }));
    });
}

/* ------------------------------------------------------------------ *
 * Disk usage
 * ------------------------------------------------------------------ */

/** statvfs is an OpenSSH extension; ssh2 throws outright when it is absent. */
function diskUsage(tabId, remotePath) {
    return withSftp(tabId, (sftp, resolve) => {
        try {
            sftp.ext_openssh_statvfs(remotePath, (err, fsInfo) => {
                if (err || !fsInfo) {
                    resolve({ success: false });
                    return;
                }
                const blockSize = Number(fsInfo.f_frsize || fsInfo.f_bsize || 0);
                resolve({
                    success: true,
                    total: Number(fsInfo.f_blocks || 0) * blockSize,
                    free: Number(fsInfo.f_bavail || 0) * blockSize,
                });
            });
        } catch {
            // Server does not advertise the extension.
            resolve({ success: false });
        }
    });
}

/* ------------------------------------------------------------------ *
 * Compress / extract (run on the server through an exec channel)
 * ------------------------------------------------------------------ */

/**
 * Run a shell command on the server through the SSH client's exec channel.
 * Resolves { success, message } where message is the trimmed error output on
 * failure. A 30 s timeout guards against a wedged exec.
 */
function execRemote(tabId, command) {
    return new Promise((resolve) => {
        const client = ssh.sessions.get(tabId)?.client;
        if (!client) {
            resolve({ success: false, message: 'No active SSH session' });
            return;
        }

        let settled = false;
        const settle = (value) => {
            if (settled) return;
            settled = true;
            resolve(value);
        };

        const timer = setTimeout(() => settle({ success: false, message: 'Command timed out' }), 30000);

        client.exec(command, (err, stream) => {
            if (err) {
                clearTimeout(timer);
                settle({ success: false, message: err.message });
                return;
            }

            let stdout = '';
            let stderr = '';
            stream.on('data', (data) => { stdout += data.toString(); });
            stream.stderr.on('data', (data) => { stderr += data.toString(); });
            stream.on('close', (code) => {
                clearTimeout(timer);
                if (code === 0) {
                    settle({ success: true, stdout });
                } else {
                    settle({ success: false, message: stderr.trim() || `Command exited with ${code}`, stdout });
                }
            });
        });
    });
}

// Archive formats we can create. Each entry maps the user-facing label to the
// file extension and the command that produces it. `cd` into the parent
// directory first so the archive ends up next to its sources and the paths
// inside are relative.

// The one line a compress run prints on stderr when the archive it would
// write already exists. Chosen to be unambiguous against real tool output.
const ARCHIVE_EXISTS_MARKER = 'NOXSSH_ARCHIVE_EXISTS';

const COMPRESS_FORMATS = {
    zip:     { ext: 'zip',     cmd: (out, files) => `zip -r ${shellQuote(out)} ${files.map(shellQuote).join(' ')}` },
    tar:     { ext: 'tar',     cmd: (out, files) => `tar -cf ${shellQuote(out)} ${files.map(shellQuote).join(' ')}` },
    'tar.gz':{ ext: 'tar.gz',  cmd: (out, files) => `tar -czf ${shellQuote(out)} ${files.map(shellQuote).join(' ')}` },
    'tar.bz2':{ ext: 'tar.bz2', cmd: (out, files) => `tar -cjf ${shellQuote(out)} ${files.map(shellQuote).join(' ')}` },
    'tar.xz':{ ext: 'tar.xz',  cmd: (out, files) => `tar -cJf ${shellQuote(out)} ${files.map(shellQuote).join(' ')}` },
    '7z':    { ext: '7z',      cmd: (out, files) => `7z a ${shellQuote(out)} ${files.map(shellQuote).join(' ')}` },
};

/**
 * Compress one or more remote paths into an archive in their parent directory.
 * `format` is a key from COMPRESS_FORMATS. The archive name is derived from the
 * first source (or "archive" when several are selected) with the format's
 * extension appended.
 */
async function compress(tabId, sources, format) {
    const list = Array.isArray(sources) ? sources : [sources];
    if (list.length === 0) return { success: false, message: 'Nothing to compress' };

    const spec = COMPRESS_FORMATS[format];
    if (!spec) return { success: false, message: `Unsupported format: ${format}` };

    // All sources must share the same parent; the archive is written there.
    const dir = path.posix.dirname(list[0]);
    for (const source of list) {
        if (path.posix.dirname(source) !== dir) {
            return { success: false, message: 'Selected files must be in the same directory' };
        }
    }

    const basenames = list.map(p => path.posix.basename(p));
    const stem = list.length === 1 ? path.posix.basename(list[0]) : 'archive';
    const archive = `${stem}.${spec.ext}`;

    // An existing archive is not overwritten silently: zip and tar would both
    // happily do it. A guard ahead of the real command bails out with a
    // single-line marker on stderr, which execRemote hands back as its
    // failure message — one round trip decides both the question and the run.
    const guard = `if [ -e ${shellQuote(archive)} ]; then `
        + `printf '%s\\n' ${shellQuote(ARCHIVE_EXISTS_MARKER)} >&2; exit 1; fi`;

    // Build the command inside the parent directory so paths inside the
    // archive stay relative and the archive lands next to the sources.
    const inner = spec.cmd(archive, basenames);
    const command = `cd ${shellQuote(dir)} && ${guard} && ${inner}`;

    const result = await execRemote(tabId, command);
    if (!result.success && result.message === ARCHIVE_EXISTS_MARKER) {
        return { success: false, exists: true, archive };
    }
    return result;
}

// How to unpack each extension we recognise. The command runs in the file's
// parent directory and extracts in place. `tar` auto-detects the compression
// from the magic bytes when no -j/-J/-z flag is given, so a single invocation
// covers .tar, .tar.gz, .tar.bz2 and .tar.xz.
const EXTRACT_RULES = [
    { pattern: /\.zip$/i, list: (f) => `unzip -Z1 ${shellQuote(f)}`, cmd: (f) => `unzip -o ${shellQuote(f)}` },
    { pattern: /\.(tar|tar\.gz|tgz|tar\.bz2|tbz2|tar\.xz|txz)$/i, list: (f) => `tar -tf ${shellQuote(f)}`, cmd: (f) => `tar -xf ${shellQuote(f)}` },
    {
        pattern: /\.7z$/i,
        list: (f) => `7z l -slt ${shellQuote(f)}`,
        parse: (line) => (line.startsWith('Path = ') ? line.slice(7).trim() : ''),
        cmd: (f) => `7z x -y ${shellQuote(f)}`,
    },
    { pattern: /\.gz$/i, target: (f) => f.replace(/\.gz$/i, ''), cmd: (f) => `gunzip -k -f ${shellQuote(f)}` },
    { pattern: /\.bz2$/i, target: (f) => f.replace(/\.bz2$/i, ''), cmd: (f) => `bunzip2 -k -f ${shellQuote(f)}` },
    { pattern: /\.xz$/i, target: (f) => f.replace(/\.xz$/i, ''), cmd: (f) => `unxz -k -f ${shellQuote(f)}` },
    { pattern: /\.rar$/i, list: (f) => `unrar lb ${shellQuote(f)}`, cmd: (f) => `unrar x -o+ ${shellQuote(f)}` },
];

/**
 * Extract a remote archive in place. The format is guessed from the file
 * extension. Single-file compressors (.gz/.bz2/.xz) keep the original with
 * `-k`; everything else unpacks into the current directory. Existing files are
 * never overwritten silently: the top-level names inside the archive are
 * checked first and a conflict aborts with `exists: true`.
 */
async function extract(tabId, archivePath) {
    const rule = EXTRACT_RULES.find(r => r.pattern.test(archivePath));
    if (!rule) {
        return { success: false, message: `Unsupported archive format: ${path.posix.basename(archivePath)}` };
    }

    const dir = path.posix.dirname(archivePath);
    const name = path.posix.basename(archivePath);

    // Collect the top-level names this archive would write into the directory.
    let targets = [];
    if (rule.target) {
        targets = [rule.target(name)];
    } else {
        const listed = await execRemote(tabId, `cd ${shellQuote(dir)} && ${rule.list(name)}`);
        if (listed.success) {
            const lines = String(listed.stdout || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
            targets = lines
                .map(line => (rule.parse ? rule.parse(line) : line))
                .filter(Boolean)
                .map(entry => entry.replace(/^\.\//, '').split('/')[0]);
        }
        // Listing failures fall through to the real extract command, which
        // reports missing tools (unzip / 7z / unrar) on its own.
    }
    targets = [...new Set(targets)].filter(target => target && target !== name);

    if (targets.length > 0) {
        const probe = `cd ${shellQuote(dir)} && for f in ${targets.map(shellQuote).join(' ')}; do [ -e "$f" ] && printf '%s\\n' "$f"; done`;
        const checked = await execRemote(tabId, probe);
        const conflicts = String(checked.stdout || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
        if (conflicts.length > 0) {
            return { success: false, exists: true, archive: name, conflicts };
        }
    }

    const command = `cd ${shellQuote(dir)} && ${rule.cmd(name)}`;
    const result = await execRemote(tabId, command);
    // Hand back the top-level names the archive produced so the view can
    // select and scroll to them once the listing refreshes.
    return result.success ? { ...result, extracted: targets } : result;
}

module.exports = {
    init,
    close,
    withSftp,
    call,
    list,
    home,
    realpath,
    stat,
    mkdir,
    mkdirRecursive,
    createFile,
    rename,
    chmod,
    remove,
    transferRemote,
    diskUsage,
    compress,
    extract,
    isDirMode,
    isLinkMode,
    toEntry,
};
