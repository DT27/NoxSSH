/**
 * Shape and validation for path bookmarks: remote paths the user keeps around
 * so the SFTP browser can jump to them and a terminal session can `cd` into
 * them without retyping.
 *
 * Modelled on `snippet-config.js` and kept free of dependencies for the same
 * reason: the store and the IPC layer agree on one record shape without
 * requiring each other.
 *
 * An empty `hostIds` means the bookmark is offered on every host; naming hosts
 * narrows it, exactly like a snippet's scoping.
 */

const MAX_PATH_LENGTH = 4096;
const MAX_NAME_LENGTH = 120;

let counter = 0;

function nextId() {
    counter += 1;
    return `pathbm-${Date.now()}-${counter}`;
}

const clean = (value) => (typeof value === 'string' ? value.trim() : '');

/** Host ids this bookmark is scoped to. Empty means every host. */
function normalizeHostIds(raw) {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    for (const entry of raw) {
        const id = clean(entry);
        if (id) seen.add(id);
    }
    return [...seen];
}

/** The name a bookmark shows when the user did not give it one: its tail. */
const tailOf = (path) => {
    const trimmed = String(path).replace(/\/+$/, '');
    const index = trimmed.lastIndexOf('/');
    return index >= 0 ? trimmed.slice(index + 1) : trimmed;
};

function normalizePathBookmark(raw = {}) {
    const path = clean(raw.path).slice(0, MAX_PATH_LENGTH);
    const name = clean(raw.name).slice(0, MAX_NAME_LENGTH) || tailOf(path) || '/';
    return {
        id: clean(raw.id) || nextId(),
        name,
        path,
        hostIds: normalizeHostIds(raw.hostIds),
    };
}

const normalizePathBookmarks = (list) =>
    (Array.isArray(list) ? list : [])
        .filter(entry => entry && typeof entry === 'object')
        .map(normalizePathBookmark);

/** Returns an empty string when the bookmark is usable, or the reason it isn't. */
function validatePathBookmark(bookmark) {
    if (!clean(bookmark?.path)) return 'Path is required';
    if (clean(bookmark.path).length > MAX_PATH_LENGTH) {
        return `Path is longer than ${MAX_PATH_LENGTH} characters`;
    }
    return '';
}

module.exports = {
    MAX_PATH_LENGTH,
    MAX_NAME_LENGTH,
    normalizePathBookmark,
    normalizePathBookmarks,
    validatePathBookmark,
};
