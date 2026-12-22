import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import {
    Folder01Icon,
    File01Icon,
    FileAddIcon,
    FolderAddIcon,
    Download01Icon,
    Upload01Icon,
    Edit01Icon,
    PencilEdit01Icon,
    Delete02Icon,
    Copy01Icon,
    Scissor01Icon,
    ClipboardIcon,
    LockKeyIcon,
    InformationCircleIcon,
    Link01Icon,
    Loading03Icon,
    Refresh01Icon,
    Alert02Icon,
    HardDriveIcon,
    ArchiveIcon,
    Bookmark01Icon,
    Add01Icon,
} from 'hugeicons-react';

import { useSftp } from '../hooks/useSftp';
import { useTransfers } from '../hooks/useTransfers';
import { usePathBookmarks } from '../hooks/usePathBookmarks';
import { joinRemote, isInside } from '../lib/remote-path';
import { filterBookmarks } from '../lib/path-bookmarks';
import { formatSize } from '../lib/format';
import { toastOptions, toastStyle } from '../lib/toast';
import { useT } from '../i18n';

import SftpToolbar from './sftp/SftpToolbar';
import FileTable from './sftp/FileTable';
import TransferPanel from './sftp/TransferPanel';
import ContextMenu from './ui/ContextMenu';
import ConfirmDialog from './ui/ConfirmDialog';
import ConflictDialog from './sftp/ConflictDialog';
import PermissionsModal from './sftp/PermissionsModal';
import PropertiesModal from './sftp/PropertiesModal';
import PathBookmarkDialog from './sftp/PathBookmarkDialog';

const SORT_STORAGE_KEY = 'sftp.sort';
const HIDDEN_STORAGE_KEY = 'sftp.showHidden';
const LOCAL_DIR_STORAGE_KEY = 'sftp.lastLocalDir';

const readStored = (key, fallback) => {
    try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
    } catch {
        return fallback;
    }
};

const writeStored = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Storage is full or blocked; the preference just won't persist.
    }
};

/**
 * Paths a drop event carries, in the order the OS reported them.
 *
 * Resolved through the preload rather than the old `File.path`, which Electron
 * removed in 32. A File with no backing path (dragged from another app's
 * virtual folder, or a synthesised one) resolves to '' and drops out here.
 */
function droppedPaths(event) {
    return Array.from(event.dataTransfer?.files || [])
        .map(file => window.api.local.pathForFile(file))
        .filter(Boolean);
}

/** The name a copy of `name` gets when the server avoids a collision. */
function nextCopyName(name, taken) {
    const dot = name.lastIndexOf('.');
    const extension = dot > 0 ? name.slice(dot) : '';
    const stem = extension ? name.slice(0, -extension.length) : name;

    let index = 2;
    while (taken.has(`${stem} (${index})${extension}`)) index++;
    return `${stem} (${index})${extension}`;
}

function SftpView({ tabId, isActive = true, syncPath = '', syncId = 0, hostId = null, hostName = '' }) {
    const t = useT();
    const {
        path, homePath, entries, loading, ready, initError, disk,
        canGoBack, canGoForward, open, openTyped, refresh, goUp, goHome, goBack, goForward,
    } = useSftp(tabId);

    const {
        transfers, summary, conflict, respondToConflict,
        cancel, cancelAll, retry, clearFinished,
    } = useTransfers(tabId);

    const [selection, setSelection] = useState(() => new Set());
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const [anchorIndex, setAnchorIndex] = useState(-1);
    // Entry names to select and scroll to once the listing reloads after a
    // file operation (compress, extract, rename, paste, …).
    const [revealTarget, setRevealTarget] = useState(null);

    const [sort, setSort] = useState(() => readStored(SORT_STORAGE_KEY, { key: 'name', direction: 'asc' }));
    const [filter, setFilter] = useState('');
    const [showHidden, setShowHidden] = useState(() => readStored(HIDDEN_STORAGE_KEY, true));

    const [renaming, setRenaming] = useState(null);
    const [renameValue, setRenameValue] = useState('');
    const [draft, setDraft] = useState(null); // { type: 'folder' | 'file', value }

    const [contextMenu, setContextMenu] = useState(null);
    const [bookmarkMenu, setBookmarkMenu] = useState(null);
    const [bookmarkDialog, setBookmarkDialog] = useState(null);
    const [confirmState, setConfirmState] = useState(null);
    const [permissionsFor, setPermissionsFor] = useState(null);
    const [propertiesFor, setPropertiesFor] = useState(null);

    const [clipboard, setClipboard] = useState(null); // { mode, paths, sourceDir }
    const [editedPaths, setEditedPaths] = useState(() => new Set());
    const [transfersExpanded, setTransfersExpanded] = useState(false);
    const [dragDepth, setDragDepth] = useState(0);

    const listRef = useRef(null);
    const filterRef = useRef(null);
    const draftInputRef = useRef(null);
    // Enter commits and then the field blurs, which would commit a second time.
    const committing = useRef(false);
    // The toast currently showing copy/delete progress, updated in place.
    const progressToastRef = useRef(null);
    // Inline editors commit on blur. Escape has to cancel *before* the field
    // unmounts, so the pending edit is tracked in a ref the blur handler can
    // see, because reading React state there would still show the cancelled edit.
    const renamingRef = useRef(null);
    const draftRef = useRef(null);
    const typeAhead = useRef({ buffer: '', timer: null });

    /* -------------------------------------------------------------- *
     * Derived list
     * -------------------------------------------------------------- */

    const visibleEntries = useMemo(() => {
        const needle = filter.trim().toLowerCase();
        const direction = sort.direction === 'asc' ? 1 : -1;

        const list = entries
            .map(entry => ({ ...entry, hidden: entry.name.startsWith('.') }))
            .filter(entry => (showHidden || !entry.hidden)
                && (!needle || entry.name.toLowerCase().includes(needle)));

        return list.sort((a, b) => {
            // Directories lead regardless of the column, the way every file
            // manager does it, since sorting by size otherwise scatters them.
            const aDir = a.isDirectory || a.targetIsDirectory;
            const bDir = b.isDirectory || b.targetIsDirectory;
            if (aDir !== bDir) return aDir ? -1 : 1;

            switch (sort.key) {
                case 'size': return ((a.size || 0) - (b.size || 0)) * direction;
                case 'modifyTime': return ((a.modifyTime || 0) - (b.modifyTime || 0)) * direction;
                case 'mode': return (((a.mode || 0) & 0o7777) - ((b.mode || 0) & 0o7777)) * direction;
                default:
                    return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
                        * direction;
            }
        });
    }, [entries, filter, showHidden, sort]);

    const selectedEntries = useMemo(
        () => visibleEntries.filter(entry => selection.has(entry.name)),
        [visibleEntries, selection]
    );

    const focusedEntry = focusedIndex >= 0 ? visibleEntries[focusedIndex] : null;

    const revealEntries = useCallback((names) => {
        const list = (Array.isArray(names) ? names : [names]).filter(Boolean);
        if (list.length === 0) return;
        setRevealTarget({ names: list, nonce: Date.now() });
    }, []);

    // Applied after the refreshed listing is rendered: the row is selected and
    // the table scrolls it into view via focusedIndex.
    useEffect(() => {
        if (!revealTarget) return;

        const matches = [];
        visibleEntries.forEach((entry, index) => {
            if (revealTarget.names.includes(entry.name)) matches.push({ name: entry.name, index });
        });

        setRevealTarget(null);
        if (matches.length === 0) return;

        setSelection(new Set(matches.map(match => match.name)));
        setFocusedIndex(matches[0].index);
        setAnchorIndex(matches[0].index);
    }, [revealTarget, visibleEntries]);

    const pathOf = useCallback((entry) => joinRemote(path, entry.name), [path]);

    /* -------------------------------------------------------------- *
     * Persisted preferences
     * -------------------------------------------------------------- */

    useEffect(() => writeStored(SORT_STORAGE_KEY, sort), [sort]);
    useEffect(() => writeStored(HIDDEN_STORAGE_KEY, showHidden), [showHidden]);

    // Entries changed under us, so drop selections that no longer exist.
    useEffect(() => {
        setSelection((current) => {
            if (current.size === 0) return current;
            const names = new Set(entries.map(entry => entry.name));
            const next = new Set([...current].filter(name => names.has(name)));
            return next.size === current.size ? current : next;
        });
    }, [entries]);

    // Navigating resets the cursor and any half-finished inline edit.
    useEffect(() => {
        setSelection(new Set());
        setFocusedIndex(-1);
        setAnchorIndex(-1);
        setRevealTarget(null);
        renamingRef.current = null;
        setRenaming(null);
        draftRef.current = null;
        setDraft(null);
        setFilter('');
    }, [path]);

    /* -------------------------------------------------------------- *
     * Main-process events
     * -------------------------------------------------------------- */

    // A finished upload changed the tree we are looking at.
    useEffect(() => window.api.sftp.onChanged((payload) => {
        if (payload.tabId !== tabId || payload.direction !== 'upload') return;
        refresh({ silent: true }).then(() => {
            const destination = payload.destination || '';
            const slash = destination.lastIndexOf('/');
            const dir = slash > 0 ? destination.slice(0, slash) : '/';
            if (slash >= 0 && dir === path) revealEntries([destination.slice(slash + 1)]);
        });
    }), [tabId, path, refresh, revealEntries]);

    // Copy / duplicate / delete progress updates the pending toast in place.
    useEffect(() => window.api.sftp.onOperationProgress((payload) => {
        if (payload?.tabId !== tabId) return;
        const current = progressToastRef.current;
        if (!current || current.type !== payload.type) return;

        const total = payload.total || 0;
        const done = payload.done || 0;
        const percent = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
        const message = total > 0
            ? t(payload.type === 'copy' ? 'sftp.progress.copying' : 'sftp.progress.deleting', {
                name: payload.name || current.name || '',
                done,
                total,
                percent,
            })
            : current.label;

        toast.loading(message, { id: current.id, style: toastStyle(), duration: Infinity });
    }), [tabId, t]);

    useEffect(() => window.api.remoteEdit.onStatus((status) => {
        if (status.tabId !== tabId) return;

        setEditedPaths((current) => {
            const next = new Set(current);
            if (status.state === 'stopped' || status.state === 'error') next.delete(status.remotePath);
            else next.add(status.remotePath);
            return next;
        });

        if (status.state === 'saved') {
            toast.success(t('sftp.remoteEdit.saved', { name: status.name }), toastOptions({ duration: 2000 }));
            refresh({ silent: true });
        } else if (status.state === 'error') {
            toast.error(t('sftp.remoteEdit.error', {
                name: status.name,
                error: status.message || t('sftp.error.operationFailed'),
            }), toastOptions({ duration: 6000 }));
        }
    }), [tabId, refresh, t]);

    // Restore edit markers when the pane remounts on an existing session.
    useEffect(() => {
        window.api.remoteEdit.list(tabId)
            .then(list => setEditedPaths(new Set(list.map(item => item.remotePath))))
            .catch(() => {});
    }, [tabId]);

    // Open the drawer on its own the first time something starts moving.
    useEffect(() => {
        if (summary.active > 0) setTransfersExpanded(true);
    }, [summary.active > 0]); // eslint-disable-line react-hooks/exhaustive-deps

    /* -------------------------------------------------------------- *
     * Selection
     * -------------------------------------------------------------- */

    const selectOnly = useCallback((name, index) => {
        setSelection(new Set([name]));
        setFocusedIndex(index);
        setAnchorIndex(index);
    }, []);

    const selectRange = useCallback((from, to) => {
        const [start, end] = from <= to ? [from, to] : [to, from];
        setSelection(new Set(visibleEntries.slice(start, end + 1).map(entry => entry.name)));
    }, [visibleEntries]);

    const handleRowClick = useCallback((event, entry, index) => {
        event.stopPropagation();
        listRef.current?.focus();

        if (event.shiftKey && anchorIndex >= 0) {
            selectRange(anchorIndex, index);
            setFocusedIndex(index);
            return;
        }

        if (event.ctrlKey || event.metaKey) {
            setSelection((current) => {
                const next = new Set(current);
                if (next.has(entry.name)) next.delete(entry.name);
                else next.add(entry.name);
                return next;
            });
            setFocusedIndex(index);
            setAnchorIndex(index);
            return;
        }

        selectOnly(entry.name, index);
    }, [anchorIndex, selectRange, selectOnly]);

    const clearSelection = useCallback(() => {
        setSelection(new Set());
        setFocusedIndex(-1);
        setAnchorIndex(-1);
    }, []);

    /* -------------------------------------------------------------- *
     * Transfers
     * -------------------------------------------------------------- */

    const enqueue = useCallback(async (options) => {
        const result = await window.api.transfers.enqueue(tabId, options);
        if (!result.success) toast.error(result.message, toastOptions());
        return result;
    }, [tabId]);

    const pickLocalDirectory = useCallback(async (title) => {
        const result = await window.api.dialog.open({
            properties: ['openDirectory', 'createDirectory'],
            defaultPath: readStored(LOCAL_DIR_STORAGE_KEY, undefined) || undefined,
            title,
        });
        if (result.canceled || !result.filePaths?.length) return null;
        writeStored(LOCAL_DIR_STORAGE_KEY, result.filePaths[0]);
        return result.filePaths[0];
    }, []);

    const downloadEntries = useCallback(async (targets, { ask = true } = {}) => {
        if (targets.length === 0) return;

        let destinationDir = ask ? await pickLocalDirectory(t('sftp.dialog.downloadTo')) : null;

        if (!ask) {
            const downloads = await window.api.local.downloadsDir();
            destinationDir = downloads.path;
        }
        if (!destinationDir) return;

        await enqueue({
            direction: 'download',
            sources: targets.map(pathOf),
            destinationDir,
        });
    }, [enqueue, pathOf, pickLocalDirectory, t]);

    const uploadPaths = useCallback((localPaths, destinationDir = path) => {
        if (localPaths.length === 0) return;
        return enqueue({ direction: 'upload', sources: localPaths, destinationDir });
    }, [enqueue, path]);

    const handleUploadFiles = useCallback(async () => {
        const result = await window.api.dialog.open({
            properties: ['openFile', 'multiSelections'],
            title: t('sftp.dialog.uploadFiles'),
        });
        if (result.canceled || !result.filePaths?.length) return;
        uploadPaths(result.filePaths);
    }, [uploadPaths, t]);

    const handleUploadFolder = useCallback(async () => {
        const result = await window.api.dialog.open({
            properties: ['openDirectory', 'multiSelections'],
            title: t('sftp.dialog.uploadFolder'),
        });
        if (result.canceled || !result.filePaths?.length) return;
        uploadPaths(result.filePaths);
    }, [uploadPaths, t]);

    /* -------------------------------------------------------------- *
     * Navigation / opening
     * -------------------------------------------------------------- */

    const navigate = useCallback(async (target) => {
        const result = await open(target);
        if (!result.success && !result.superseded) {
            toast.error(result.message || t('sftp.error.openPath', { path: target }), toastOptions());
        }
        return result;
    }, [open, t]);

    const openEntry = useCallback((entry) => {
        if (entry.isDirectory || entry.targetIsDirectory) {
            navigate(pathOf(entry));
            return;
        }
        if (entry.broken) {
            toast.error(t('sftp.error.brokenSymlink', { name: entry.name }), toastOptions());
            return;
        }
        downloadEntries([entry], { ask: false });
        toast.success(t('sftp.toast.downloading', { name: entry.name }), toastOptions({ duration: 2000 }));
    }, [navigate, pathOf, downloadEntries, t]);

    const handleSubmitPath = useCallback(async (value) => {
        const result = await openTyped(value);
        if (!result.success && !result.superseded) {
            toast.error(
                result.message || (result.messageKey ? t(result.messageKey) : t('sftp.error.noSuchDirectory')),
                toastOptions()
            );
        }
    }, [openTyped, t]);

    /* -------------------------------------------------------------- *
     * Path bookmarks
     *
     * Saved remote paths, offered scoped to this session's host (an empty
     * hostIds travels everywhere). Picking one is a plain navigation; the
     * delete button sits next to each row so tidying the list costs no
     * round trip to a settings page.
     * -------------------------------------------------------------- */

    const { bookmarks, save: saveBookmark, remove: removeBookmark } = usePathBookmarks();

    const openBookmarkMenu = useCallback((event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setBookmarkMenu({ x: rect.left, y: rect.bottom + 4 });
    }, []);

    const availableBookmarks = useMemo(
        () => filterBookmarks(bookmarks, { hostId }),
        [bookmarks, hostId]
    );

    const handleSaveBookmark = useCallback(async (record) => {
        const saved = await saveBookmark(record);
        toast.success(
            t('bookmarks.toast.saved', { name: saved?.name || record.name }),
            toastOptions({ duration: 2000 })
        );
    }, [saveBookmark, t]);

    const handleRemoveBookmark = useCallback(async (bookmark) => {
        await removeBookmark(bookmark.id);
        toast.success(
            t('bookmarks.toast.removed', { name: bookmark.name }),
            toastOptions({ duration: 2000 })
        );
    }, [removeBookmark, t]);

    const bookmarkMenuItems = useMemo(() => {
        if (!bookmarkMenu) return [];

        const items = [{ type: 'heading', label: t('bookmarks.menu.heading') }];

        if (availableBookmarks.length === 0) {
            items.push({
                type: 'custom',
                key: 'bookmarks-empty',
                render: () => (
                    <p className="px-2 py-1.5 text-xs text-gray-400 dark:text-neutral-500 max-w-[240px]">
                        {t('bookmarks.menu.empty')}
                    </p>
                ),
            });
        }

        for (const bookmark of availableBookmarks) {
            items.push({
                type: 'custom',
                key: `bookmark-${bookmark.id}`,
                render: (close) => (
                    <div className="flex items-center rounded-lg hover:bg-gray-100 dark:hover:bg-surface-control">
                        <button
                            type="button"
                            onClick={() => { close(); navigate(bookmark.path); }}
                            title={bookmark.path}
                            className="flex-1 min-w-0 flex flex-col items-start px-2.5 py-1.5 text-left"
                        >
                            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate max-w-full">
                                {bookmark.name}
                            </span>
                            <span className="text-[10px] font-mono text-gray-400 dark:text-neutral-500 truncate max-w-full">
                                {bookmark.path}
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                handleRemoveBookmark(bookmark);
                            }}
                            title={t('bookmarks.menu.delete')}
                            aria-label={t('bookmarks.menu.delete')}
                            className="shrink-0 w-7 h-7 mr-1 flex items-center justify-center rounded-md text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                        >
                            <Delete02Icon size={13} strokeWidth={2} />
                        </button>
                    </div>
                ),
            });
        }

        items.push({ type: 'separator' });
        items.push({
            label: t('bookmarks.menu.bookmarkCurrent'),
            icon: <Bookmark01Icon size={15} />,
            onClick: () => setBookmarkDialog({ bookmark: { name: '', path, hostIds: [] } }),
        });
        items.push({
            label: t('bookmarks.menu.new'),
            icon: <Add01Icon size={15} />,
            onClick: () => setBookmarkDialog({ bookmark: null }),
        });
        return items;
    }, [bookmarkMenu, availableBookmarks, path, navigate, handleRemoveBookmark, t]);

    /* -------------------------------------------------------------- *
     * Mutations
     * -------------------------------------------------------------- */

    const runAndRefresh = useCallback(async (action, successMessage, options = {}) => {
        const { toastId } = options;
        const toastBase = toastId ? { id: toastId } : {};
        let result;
        try {
            result = await action();
        } catch (error) {
            result = { success: false, message: error?.message || t('sftp.error.operationFailed') };
        }
        if (result?.success === false) {
            toast.error(result.message || t('sftp.error.operationFailed'), {
                ...toastBase,
                ...toastOptions({ duration: 6000 }),
            });
        } else if (successMessage) {
            toast.success(successMessage, {
                ...toastBase,
                ...toastOptions({ duration: 2000 }),
            });
        } else if (toastId) {
            toast.remove(toastId);
        }
        await refresh({ silent: true });
        return result;
    }, [refresh, t]);

    const startRename = useCallback((entry) => {
        renamingRef.current = entry.name;
        setRenaming(entry.name);
        setRenameValue(entry.name);
    }, []);

    const cancelRename = useCallback(() => {
        renamingRef.current = null;
        setRenaming(null);
    }, []);

    const commitRename = useCallback(async () => {
        if (committing.current) return;

        const original = renamingRef.current;
        const next = renameValue.trim();

        renamingRef.current = null;
        setRenaming(null);
        if (!original || !next || next === original) return;

        if (next.includes('/')) {
            toast.error(t('sftp.error.invalidName'), toastOptions());
            return;
        }

        committing.current = true;
        try {
            const result = await runAndRefresh(
                () => window.api.sftp.rename(tabId, joinRemote(path, original), joinRemote(path, next)),
                t('sftp.toast.renamed', { name: next })
            );
            if (result?.success !== false) revealEntries([next]);
        } finally {
            committing.current = false;
        }
    }, [renameValue, tabId, path, runAndRefresh, revealEntries, t]);

    const startDraft = useCallback((type) => {
        const next = { type, value: '' };
        draftRef.current = next;
        setDraft(next);
    }, []);

    const changeDraft = useCallback((value) => {
        // The ref is updated outside the updater, because StrictMode runs updaters
        // twice, and a side effect in there is a trap waiting to spring.
        if (draftRef.current) draftRef.current = { ...draftRef.current, value };
        setDraft(current => (current ? { ...current, value } : current));
    }, []);

    const cancelDraft = useCallback(() => {
        draftRef.current = null;
        setDraft(null);
    }, []);

    const commitDraft = useCallback(async () => {
        if (committing.current) return;

        const pending = draftRef.current;
        const name = pending?.value.trim();

        draftRef.current = null;
        setDraft(null);
        if (!pending || !name) return;

        if (name.includes('/')) {
            toast.error(t('sftp.error.invalidName'), toastOptions());
            return;
        }

        committing.current = true;
        try {
            const target = joinRemote(path, name);
            const result = await runAndRefresh(
                () => pending.type === 'folder'
                    ? window.api.sftp.mkdir(tabId, target)
                    : window.api.sftp.createFile(tabId, target),
                t('sftp.toast.created', { name })
            );
            if (result?.success !== false) revealEntries([name]);
        } finally {
            committing.current = false;
        }
    }, [tabId, path, runAndRefresh, revealEntries, t]);

    const requestDelete = useCallback((targets) => {
        if (targets.length === 0) return;

        const single = targets.length === 1;
        const directories = targets.filter(entry => entry.isDirectory).length;
        const count = targets.length;
        const messageKey = single
            ? (directories > 0 ? 'sftp.delete.messageDirectory' : 'sftp.delete.messageFile')
            : (directories > 0 ? 'sftp.delete.messageManyWithFolders' : 'sftp.delete.messageMany');

        setConfirmState({
            title: single
                ? t('sftp.delete.titleOne')
                : t('sftp.delete.titleCount', { count }),
            message: single
                ? t(messageKey, { name: targets[0].name })
                : t(messageKey, { count }),
            details: single ? null : targets.map(entry => entry.name),
            confirmLabel: t('common.delete'),
            onConfirm: async () => {
                setConfirmState(null);
                const toastId = `sftp-delete-${Date.now()}`;
                progressToastRef.current = {
                    id: toastId,
                    type: 'delete',
                    name: single ? targets[0].name : '',
                    label: single
                        ? t('sftp.toast.deleting', { name: targets[0].name })
                        : t('sftp.toast.deletingMany', { count }),
                };
                toast.loading(progressToastRef.current.label, { id: toastId, style: toastStyle(), duration: Infinity });
                try {
                    await runAndRefresh(
                        () => window.api.sftp.remove(tabId, targets.map(pathOf)),
                        single
                            ? t('sftp.toast.deletedOne', { name: targets[0].name })
                            : t('sftp.toast.deletedCount', { count }),
                        { toastId }
                    );
                } finally {
                    progressToastRef.current = null;
                }
                clearSelection();
            },
        });
    }, [tabId, pathOf, runAndRefresh, clearSelection, t]);

    /* ---- Compress / extract ---- */

    // Archive formats offered in the right-click "Compress" submenu. The label
    // is the extension, which is both what the user picks and what they will
    // see on disk; the value is the format key the main process understands.
    const COMPRESS_FORMATS = [
        { label: '.zip', value: 'zip' },
        { label: '.tar', value: 'tar' },
        { label: '.tar.gz', value: 'tar.gz' },
        { label: '.tar.bz2', value: 'tar.bz2' },
        { label: '.tar.xz', value: 'tar.xz' },
        { label: '.7z', value: '7z' },
    ];

    // File extensions that can be unpacked. Used to decide whether the
    // "Extract" item appears for a given selection.
    const ARCHIVE_RE = /\.(zip|tar|tar\.gz|tgz|tar\.bz2|tbz2|tar\.xz|txz|7z|gz|bz2|xz|rar)$/i;

    const isArchive = useCallback((entry) => !entry.isDirectory && ARCHIVE_RE.test(entry.name), []);

    // Compression can run for many seconds on a slow link, so a spinner goes up
    // the moment the pick is made and the outcome replaces it under the same id
    // — one bubble, never two. The update is guarded by try/catch so a thrown
    // bridge call still lands on the result branch instead of stranding the
    // spinner on screen forever.
    const pendingToast = useCallback((message) => toast.loading(message, {
        style: toastStyle(),
        duration: Infinity,
    }), []);

    const archiveName = useCallback((targets, format) => {
        const stem = targets.length === 1 ? targets[0].name : 'archive';
        return `${stem}.${format}`;
    }, []);

    const handleCompress = useCallback(async (targets, format) => {
        if (targets.length === 0) return;

        const archive = archiveName(targets, format);

        // A same-named archive in the current listing is reported before any
        // work starts: instant feedback, and it does not depend on the main
        // process carrying the guard (the guard still covers a stale listing).
        if (entries.some(entry => entry.name === archive)) {
            toast.error(
                t('sftp.error.archiveExists', { name: archive }),
                toastOptions({ duration: 6000 })
            );
            return;
        }

        const toastId = pendingToast(t('sftp.toast.compressing', { name: archive }));

        let result;
        try {
            result = await window.api.sftp.compress(tabId, targets.map(pathOf), format);
        } catch (error) {
            result = { success: false, message: error?.message || t('sftp.error.compressionFailed') };
        }

        if (result?.success === false) {
            toast.error(
                result.exists
                    ? t('sftp.error.archiveExists', { name: result.archive || archive })
                    : (result.message || t('sftp.error.compressionFailed')),
                { id: toastId, ...toastOptions({ duration: 6000 }) }
            );
        } else {
            toast.success(
                targets.length === 1
                    ? t('sftp.toast.compressedOne', { name: targets[0].name, extension: `.${format}` })
                    : t('sftp.toast.compressedCount', { count: targets.length, extension: `.${format}` }),
                { id: toastId, ...toastOptions({ duration: 2000 }) }
            );
        }
        await refresh({ silent: true });
        if (result?.success !== false) revealEntries([archive]);
    }, [tabId, pathOf, refresh, pendingToast, archiveName, entries, revealEntries, t]);

    const handleExtract = useCallback(async (entry) => {
        const toastId = pendingToast(t('sftp.toast.extracting', { name: entry.name }));

        let result;
        try {
            result = await window.api.sftp.extract(tabId, pathOf(entry));
        } catch (error) {
            result = { success: false, message: error?.message || t('sftp.error.extractionFailed') };
        }

        if (result?.success === false) {
            toast.error(
                result.exists
                    ? t('sftp.error.extractExists', { name: result.conflicts?.[0] || result.archive || entry.name })
                    : (result.message || t('sftp.error.extractionFailed')),
                { id: toastId, ...toastOptions({ duration: 6000 }) }
            );
        } else {
            toast.success(
                t('sftp.toast.extracted', { name: entry.name }),
                { id: toastId, ...toastOptions({ duration: 2000 }) }
            );
        }
        await refresh({ silent: true });
        if (result?.success !== false) revealEntries(result?.extracted || []);
    }, [tabId, pathOf, refresh, pendingToast, revealEntries, t]);

    const handleChmod = useCallback(async (mode, recursive) => {
        const entry = permissionsFor;
        setPermissionsFor(null);
        const result = await runAndRefresh(
            () => window.api.sftp.chmod(tabId, pathOf(entry), mode, recursive),
            t('sftp.toast.permissionsUpdated', { name: entry.name })
        );
        if (result?.success !== false) revealEntries([entry.name]);
    }, [permissionsFor, tabId, pathOf, runAndRefresh, revealEntries, t]);

    const handleEditLocally = useCallback(async (entry) => {
        const result = await window.api.remoteEdit.open(tabId, pathOf(entry));
        if (!result.success) {
            toast.error(result.message || t('sftp.error.openFile'), toastOptions({ duration: 6000 }));
            return;
        }
        if (!result.reused) {
            toast.success(t('sftp.toast.editOpened', { name: entry.name }), toastOptions({ duration: 4000 }));
        }
    }, [tabId, pathOf, t]);

    const stopEditing = useCallback(async (entry) => {
        await window.api.remoteEdit.stop(tabId, pathOf(entry));
        toast.success(t('sftp.toast.editStopped', { name: entry.name }), toastOptions({ duration: 2000 }));
    }, [tabId, pathOf, t]);

    /* -------------------------------------------------------------- *
     * Clipboard (remote to remote)
     * -------------------------------------------------------------- */

    const copyToClipboard = useCallback((mode, targets) => {
        if (targets.length === 0) return;
        setClipboard({ mode, paths: targets.map(pathOf), sourceDir: path });
        toast.success(
            t(mode === 'cut' ? 'sftp.toast.moveReady' : 'sftp.toast.copyReady', { count: targets.length }),
            toastOptions({ duration: 2000 })
        );
    }, [pathOf, path, t]);

    const paste = useCallback(async () => {
        if (!clipboard) return;

        const selfReferential = clipboard.paths.find(source => isInside(source, path));
        if (selfReferential) {
            toast.error(t('sftp.error.pasteInsideItself'), toastOptions());
            return;
        }
        if (clipboard.mode === 'cut' && clipboard.sourceDir === path) {
            toast.error(t('sftp.error.sameFolder'), toastOptions());
            return;
        }

        const count = clipboard.paths.length;

        // Names the server is expected to create, used when the bridge reply
        // predates the `created` field (an older main process).
        const taken = new Set(entries.map(item => item.name));
        const fallbackNames = clipboard.paths.map((source) => {
            const name = nextCopyName(source.split('/').pop(), taken);
            taken.add(name);
            return name;
        });

        const result = await runAndRefresh(
            () => window.api.sftp.copy(tabId, clipboard.paths, path, clipboard.mode === 'cut'),
            t(clipboard.mode === 'cut' ? 'sftp.toast.movedCount' : 'sftp.toast.copiedCount', { count })
        );

        if (result?.success !== false) {
            if (clipboard.mode === 'cut') setClipboard(null);
            revealEntries(result?.created?.length ? result.created : fallbackNames);
        }
    }, [clipboard, entries, path, tabId, runAndRefresh, revealEntries, t]);

    const duplicate = useCallback(async (entry) => {
        const taken = new Set(entries.map(item => item.name));
        const fallback = nextCopyName(entry.name, taken);

        const toastId = `sftp-copy-${Date.now()}`;
        progressToastRef.current = {
            id: toastId,
            type: 'copy',
            name: entry.name,
            label: t('sftp.toast.copying', { name: entry.name }),
        };
        toast.loading(progressToastRef.current.label, { id: toastId, style: toastStyle(), duration: Infinity });

        const finish = (value) => {
            progressToastRef.current = null;
            if (value?.success === false) {
                toast.error(value.message || t('sftp.error.operationFailed'), {
                    id: toastId,
                    ...toastOptions({ duration: 6000 }),
                });
            } else {
                toast.success(
                    t('sftp.toast.duplicated', { name: value?.created?.[0] || fallback }),
                    { id: toastId, ...toastOptions({ duration: 2000 }) }
                );
            }
        };

        let settled = false;
        let result = null;
        const pending = window.api.sftp.copy(tabId, [pathOf(entry)], path, false)
            .then((value) => { settled = true; result = value; return value; })
            .catch((error) => {
                settled = true;
                result = { success: false, message: error?.message || t('sftp.error.operationFailed') };
                return result;
            });

        // If the server has not answered promptly, refresh first so the list
        // is never left stale, then refresh and reveal again when it answers.
        await Promise.race([pending, new Promise((resolve) => setTimeout(resolve, 2500))]);

        if (!settled) {
            await refresh({ silent: true });
            pending.then(async (value) => {
                finish(value);
                if (value?.success === false) return;
                await refresh({ silent: true });
                revealEntries(value?.created?.length ? value.created : [fallback]);
            });
            return;
        }

        finish(result);
        await refresh({ silent: true });
        if (result?.success !== false) {
            revealEntries(result?.created?.length ? result.created : [fallback]);
        }
    }, [entries, tabId, pathOf, path, refresh, revealEntries, t]);

    /* -------------------------------------------------------------- *
     * Drag and drop
     * -------------------------------------------------------------- */

    const handleDragOver = useCallback((event) => {
        if (!event.dataTransfer?.types?.includes('Files')) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
    }, []);

    const handleDragEnter = useCallback((event) => {
        if (!event.dataTransfer?.types?.includes('Files')) return;
        event.preventDefault();
        // Counted, because dragging across child elements fires leave/enter pairs.
        setDragDepth(depth => depth + 1);
    }, []);

    const handleDragLeave = useCallback(() => {
        setDragDepth(depth => Math.max(0, depth - 1));
    }, []);

    const handleDrop = useCallback((event) => {
        event.preventDefault();
        setDragDepth(0);

        const paths = droppedPaths(event);
        if (paths.length === 0) {
            toast.error(t('sftp.error.dropLocalOnly'), toastOptions());
            return;
        }
        uploadPaths(paths);
    }, [uploadPaths, t]);

    const handleDropOnFolder = useCallback((event, entry) => {
        setDragDepth(0);
        const paths = droppedPaths(event);
        if (paths.length === 0) return;
        uploadPaths(paths, pathOf(entry));
    }, [uploadPaths, pathOf]);

    /* -------------------------------------------------------------- *
     * Keyboard
     * -------------------------------------------------------------- */

    const moveFocus = useCallback((delta, extend) => {
        if (visibleEntries.length === 0) return;

        const next = focusedIndex < 0
            ? (delta > 0 ? 0 : visibleEntries.length - 1)
            : Math.max(0, Math.min(visibleEntries.length - 1, focusedIndex + delta));

        setFocusedIndex(next);

        if (extend && anchorIndex >= 0) {
            selectRange(anchorIndex, next);
        } else {
            setSelection(new Set([visibleEntries[next].name]));
            setAnchorIndex(next);
        }
    }, [visibleEntries, focusedIndex, anchorIndex, selectRange]);

    /** Jump to the next entry starting with the typed run of characters. */
    const handleTypeAhead = useCallback((character) => {
        const state = typeAhead.current;
        clearTimeout(state.timer);
        state.buffer += character.toLowerCase();
        state.timer = setTimeout(() => { state.buffer = ''; }, 700);

        const from = state.buffer.length === 1 ? focusedIndex + 1 : focusedIndex;
        const total = visibleEntries.length;

        for (let step = 0; step < total; step++) {
            const index = (Math.max(0, from) + step) % total;
            if (visibleEntries[index].name.toLowerCase().startsWith(state.buffer)) {
                selectOnly(visibleEntries[index].name, index);
                return;
            }
        }
    }, [visibleEntries, focusedIndex, selectOnly]);

    const handleKeyDown = useCallback((event) => {
        // Inline editors and dialogs own their own keys.
        if (renaming || draft || confirmState || permissionsFor || propertiesFor || conflict) return;

        const modifier = event.ctrlKey || event.metaKey;

        if (modifier && event.key.toLowerCase() === 'a') {
            event.preventDefault();
            setSelection(new Set(visibleEntries.map(entry => entry.name)));
            return;
        }
        if (modifier && event.key.toLowerCase() === 'c') {
            event.preventDefault();
            copyToClipboard('copy', selectedEntries);
            return;
        }
        if (modifier && event.key.toLowerCase() === 'x') {
            event.preventDefault();
            copyToClipboard('cut', selectedEntries);
            return;
        }
        if (modifier && event.key.toLowerCase() === 'v') {
            event.preventDefault();
            paste();
            return;
        }
        if (modifier && event.key.toLowerCase() === 'f') {
            event.preventDefault();
            filterRef.current?.focus();
            return;
        }
        if ((modifier && event.key.toLowerCase() === 'r') || event.key === 'F5') {
            event.preventDefault();
            refresh();
            return;
        }

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                moveFocus(1, event.shiftKey);
                return;
            case 'ArrowUp':
                event.preventDefault();
                moveFocus(-1, event.shiftKey);
                return;
            case 'PageDown':
                event.preventDefault();
                moveFocus(15, event.shiftKey);
                return;
            case 'PageUp':
                event.preventDefault();
                moveFocus(-15, event.shiftKey);
                return;
            case 'Home':
                event.preventDefault();
                moveFocus(-visibleEntries.length, event.shiftKey);
                return;
            case 'End':
                event.preventDefault();
                moveFocus(visibleEntries.length, event.shiftKey);
                return;
            case 'Enter':
                event.preventDefault();
                if (focusedEntry) openEntry(focusedEntry);
                return;
            case 'Backspace':
                event.preventDefault();
                goUp();
                return;
            case 'Delete':
                event.preventDefault();
                requestDelete(selectedEntries);
                return;
            case 'F2':
                event.preventDefault();
                if (focusedEntry) startRename(focusedEntry);
                return;
            case 'F4':
                event.preventDefault();
                if (focusedEntry && !focusedEntry.isDirectory) handleEditLocally(focusedEntry);
                return;
            case 'Escape':
                event.preventDefault();
                if (filter) setFilter('');
                else clearSelection();
                return;
            default:
                break;
        }

        if (!modifier && !event.altKey && event.key.length === 1 && /\S/.test(event.key)) {
            event.preventDefault();
            handleTypeAhead(event.key);
        }
    }, [
        renaming, draft, confirmState, permissionsFor, propertiesFor, conflict,
        visibleEntries, selectedEntries, focusedEntry, filter,
        copyToClipboard, paste, refresh, moveFocus, openEntry, goUp,
        requestDelete, startRename, handleEditLocally, clearSelection, handleTypeAhead,
    ]);

    /* -------------------------------------------------------------- *
     * Context menu
     * -------------------------------------------------------------- */

    const openContextMenu = useCallback((event, entry, index) => {
        event.preventDefault();
        event.stopPropagation();

        // Right-clicking outside the selection re-targets it, as Explorer does.
        if (entry && !selection.has(entry.name)) selectOnly(entry.name, index);

        setContextMenu({ x: event.clientX, y: event.clientY, entry: entry || null });
    }, [selection, selectOnly]);

    const menuItems = useMemo(() => {
        if (!contextMenu) return [];

        const size = 15;
        const entry = contextMenu.entry;
        const targets = entry
            ? (selection.has(entry.name) ? selectedEntries : [entry])
            : [];

        const pasteLabel = clipboard
            ? t('sftp.action.pasteCount', { count: clipboard.paths.length })
            : t('sftp.action.paste');

        if (!entry) {
            return [
                { label: t('sftp.action.newFolder'), icon: <FolderAddIcon size={size} />, onClick: () => startDraft('folder') },
                { label: t('sftp.action.newFile'), icon: <FileAddIcon size={size} />, onClick: () => startDraft('file') },
                { type: 'separator' },
                { label: t('sftp.action.uploadFilesEllipsis'), icon: <Upload01Icon size={size} />, onClick: handleUploadFiles },
                { label: t('sftp.action.uploadFolderEllipsis'), icon: <Upload01Icon size={size} />, onClick: handleUploadFolder },
                {
                    label: pasteLabel,
                    icon: <ClipboardIcon size={size} />,
                    onClick: paste,
                    disabled: !clipboard,
                    shortcut: 'Ctrl+V',
                },
                { type: 'separator' },
                { label: t('sftp.nav.refresh'), icon: <Refresh01Icon size={size} />, onClick: () => refresh(), shortcut: 'F5' },
            ];
        }

        const single = targets.length === 1;
        const isFolder = entry.isDirectory || entry.targetIsDirectory;
        const beingEdited = editedPaths.has(pathOf(entry));

        return [
            isFolder
                ? { label: t('sftp.action.open'), icon: <Folder01Icon size={size} />, onClick: () => openEntry(entry), shortcut: '↵' }
                : { label: t('sftp.action.download'), icon: <Download01Icon size={size} />, onClick: () => downloadEntries(targets, { ask: false }), shortcut: '↵' },
            { label: t('sftp.action.downloadTo'), icon: <Download01Icon size={size} />, onClick: () => downloadEntries(targets) },
            !isFolder && (beingEdited
                ? { label: t('sftp.action.stopEditing'), icon: <PencilEdit01Icon size={size} />, onClick: () => stopEditing(entry) }
                : { label: t('sftp.action.editLocally'), icon: <Edit01Icon size={size} />, onClick: () => handleEditLocally(entry), disabled: !single, shortcut: 'F4' }),
            { type: 'separator' },
            { label: t('common.copy'), icon: <Copy01Icon size={size} />, onClick: () => copyToClipboard('copy', targets), shortcut: 'Ctrl+C' },
            { label: t('sftp.action.cut'), icon: <Scissor01Icon size={size} />, onClick: () => copyToClipboard('cut', targets), shortcut: 'Ctrl+X' },
            {
                label: pasteLabel,
                icon: <ClipboardIcon size={size} />,
                onClick: paste,
                disabled: !clipboard,
                shortcut: 'Ctrl+V',
            },
            { label: t('sftp.action.duplicate'), icon: <Copy01Icon size={size} />, onClick: () => duplicate(entry), disabled: !single },
            { type: 'separator' },
            // Extract only makes sense for a single archive; multi-select
            // compression is offered for any non-empty selection.
            single && isArchive(entry) && {
                label: t('sftp.action.extractHere'),
                icon: <ArchiveIcon size={size} />,
                onClick: () => handleExtract(entry),
            },
            {
                label: t('sftp.action.compress'),
                icon: <ArchiveIcon size={size} />,
                submenu: COMPRESS_FORMATS.map(fmt => ({
                    label: fmt.label,
                    onClick: () => handleCompress(targets, fmt.value),
                })),
            },
            { type: 'separator' },
            { label: t('common.rename'), icon: <Edit01Icon size={size} />, onClick: () => startRename(entry), disabled: !single, shortcut: 'F2' },
            { label: t('sftp.action.permissions'), icon: <LockKeyIcon size={size} />, onClick: () => setPermissionsFor(entry), disabled: !single },
            { label: t('sftp.action.copyPath'), icon: <Link01Icon size={size} />, onClick: () => {
                navigator.clipboard.writeText(targets.map(pathOf).join('\n'));
                toast.success(t('sftp.toast.pathCopied'), toastOptions({ duration: 1500 }));
            } },
            { label: t('sftp.action.properties'), icon: <InformationCircleIcon size={size} />, onClick: () => setPropertiesFor(entry), disabled: !single },
            { type: 'separator' },
            {
                label: single ? t('common.delete') : t('sftp.action.deleteCount', { count: targets.length }),
                icon: <Delete02Icon size={size} />,
                onClick: () => requestDelete(targets),
                danger: true,
                shortcut: 'Del',
            },
        ];
    }, [
        contextMenu, selection, selectedEntries, clipboard, editedPaths, pathOf,
        openEntry, downloadEntries, handleEditLocally, stopEditing, copyToClipboard,
        paste, duplicate, startRename, requestDelete, handleUploadFiles, handleUploadFolder, refresh,
        handleCompress, handleExtract, isArchive, t,
    ]);

    /* -------------------------------------------------------------- *
     * Render
     * -------------------------------------------------------------- */

    const handleSortChange = useCallback((key) => {
        setSort(current => current.key === key
            ? { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
            : { key, direction: 'asc' });
    }, []);

    useEffect(() => {
        if (draft) draftInputRef.current?.focus();
    }, [draft]);

    // Give the list the keyboard as soon as the pane becomes visible.
    useEffect(() => {
        if (isActive && ready) listRef.current?.focus();
    }, [isActive, ready]);

    // When the user flips over from the shell, land the browser in the
    // directory the shell is standing in. syncId bumps on every switch so a
    // return to the same path still re-navigates (the user may have moved
    // around in the browser between visits). Gated on `ready` so the initial
    // "open home" listing does not race and win over the sync.
    const lastSyncId = useRef(0);
    useEffect(() => {
        if (!syncId || syncId === lastSyncId.current || !syncPath || !ready) return;
        // Mark the sync as consumed even when we are already in that directory:
        // otherwise the next manual navigation changes `path`, re-runs this
        // effect and drags the browser back to the shell's cwd.
        lastSyncId.current = syncId;
        if (syncPath === path) return;
        open(syncPath, { push: false });
    }, [syncId, syncPath, path, open, ready]);

    if (initError) {
        return (
            <div className="h-full flex flex-col items-center justify-center gap-3 bg-white dark:bg-surface-base text-center px-6">
                <Alert02Icon size={40} strokeWidth={1.5} className="text-red-500" />
                <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {t('sftp.init.unavailable')}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-md">
                        {initError.message || t(initError.messageKey)}
                    </p>
                </div>
                <button
                    onClick={() => navigate(homePath)}
                    className="mt-2 px-4 py-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-black text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                    {t('session.tryAgain')}
                </button>
            </div>
        );
    }

    const selectedBytes = selectedEntries.reduce(
        (sum, entry) => sum + (entry.isDirectory ? 0 : entry.size || 0), 0
    );

    const draftRow = draft && (
        <div className="flex items-center gap-3 px-3 h-8 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-900/40">
            {draft.type === 'folder'
                ? <Folder01Icon size={16} strokeWidth={2} className="shrink-0 text-yellow-500" />
                : <File01Icon size={16} strokeWidth={2} className="shrink-0 text-gray-400" />}
            <input
                ref={draftInputRef}
                value={draft.value}
                onChange={(event) => changeDraft(event.target.value)}
                onKeyDown={(event) => {
                    event.stopPropagation();
                    if (event.key === 'Enter') commitDraft();
                    if (event.key === 'Escape') cancelDraft();
                }}
                onClick={(event) => event.stopPropagation()}
                onBlur={commitDraft}
                placeholder={t(draft.type === 'folder' ? 'sftp.input.newFolderName' : 'sftp.input.newFileName')}
                spellCheck={false}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-sm text-gray-900 dark:text-white placeholder:text-gray-400"
            />
        </div>
    );

    const emptyState = (
        <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12 pointer-events-none">
            <Folder01Icon size={40} strokeWidth={1.5} className="text-gray-300 dark:text-neutral-700 mb-3" />
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {filter ? t('common.noMatches', { query: filter }) : t('sftp.empty.folder')}
            </p>
            {!filter && (
                <p className="text-xs text-gray-400 dark:text-neutral-500 mt-1">
                    {t('sftp.empty.dropHint')}
                </p>
            )}
        </div>
    );

    return (
        <div
            className="h-full flex flex-col bg-white dark:bg-surface-base overflow-hidden relative"
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <SftpToolbar
                path={path}
                loading={loading}
                canGoBack={canGoBack}
                canGoForward={canGoForward}
                selectionCount={selection.size}
                showHidden={showHidden}
                filter={filter}
                filterRef={filterRef}
                onBack={goBack}
                onForward={goForward}
                onUp={goUp}
                onHome={goHome}
                onRefresh={() => refresh()}
                onNavigate={navigate}
                onSubmitPath={handleSubmitPath}
                onNewFolder={() => startDraft('folder')}
                onNewFile={() => startDraft('file')}
                onUploadFiles={handleUploadFiles}
                onUploadFolder={handleUploadFolder}
                onDownload={() => downloadEntries(selectedEntries)}
                onDelete={() => requestDelete(selectedEntries)}
                onToggleHidden={() => setShowHidden(value => !value)}
                onFilterChange={setFilter}
                onOpenBookmarks={openBookmarkMenu}
            />

            <div
                ref={listRef}
                tabIndex={0}
                onKeyDown={handleKeyDown}
                className="flex-1 min-h-0 flex flex-col outline-none"
            >
                <FileTable
                    entries={visibleEntries}
                    selection={selection}
                    focusedIndex={focusedIndex}
                    sort={sort}
                    currentPath={path}
                    editedPaths={editedPaths}
                    renaming={renaming}
                    renameValue={renameValue}
                    draft={draftRow}
                    emptyState={emptyState}
                    onSortChange={handleSortChange}
                    onRowClick={handleRowClick}
                    onRowDoubleClick={openEntry}
                    onRowContextMenu={openContextMenu}
                    onBackgroundClick={clearSelection}
                    onBackgroundContextMenu={(event) => openContextMenu(event, null, -1)}
                    onDropOnFolder={handleDropOnFolder}
                    onRenameChange={setRenameValue}
                    onRenameCommit={commitRename}
                    onRenameCancel={cancelRename}
                />
            </div>

            <TransferPanel
                transfers={transfers}
                summary={summary}
                expanded={transfersExpanded}
                onToggle={() => setTransfersExpanded(value => !value)}
                onCancel={cancel}
                onRetry={retry}
                onCancelAll={cancelAll}
                onClear={clearFinished}
            />

            {/* Status bar */}
            <div className="shrink-0 h-7 flex items-center gap-3 px-3 border-t border-gray-200 dark:border-surface-control text-[11px] text-gray-500 dark:text-gray-400">
                <span className="tabular-nums">
                    {entries.length !== visibleEntries.length
                        ? t('sftp.status.itemCountFiltered', { count: visibleEntries.length, total: entries.length })
                        : t('sftp.status.itemCount', { count: visibleEntries.length })}
                </span>

                {selection.size > 0 && (
                    <span className="tabular-nums">
                        · {selectedBytes > 0
                            ? t('sftp.status.selectedCountWithSize', { count: selection.size, size: formatSize(selectedBytes) })
                            : t('sftp.status.selectedCount', { count: selection.size })}
                    </span>
                )}

                {editedPaths.size > 0 && (
                    <span className="flex items-center gap-1 text-amber-600 dark:text-amber-500">
                        <PencilEdit01Icon size={11} strokeWidth={2.5} />
                        {t('sftp.status.editorCount', { count: editedPaths.size })}
                    </span>
                )}

                <span className="ml-auto flex items-center gap-3">
                    {loading && <Loading03Icon size={12} className="animate-spin" />}
                    {disk?.success && (
                        <span className="flex items-center gap-1.5 tabular-nums" title={t('sftp.status.freeSpaceHint')}>
                            <HardDriveIcon size={12} strokeWidth={2} />
                            {t('sftp.status.freeOfTotal', { free: formatSize(disk.free), total: formatSize(disk.total) })}
                        </span>
                    )}
                </span>
            </div>

            {/* Drop overlay */}
            {dragDepth > 0 && (
                <div className="absolute inset-0 z-40 m-2 rounded-xl border-2 border-dashed border-blue-500 bg-blue-500/10 dark:bg-blue-500/15 flex items-center justify-center pointer-events-none sftp-drop-zone-active">
                    <div className="text-center">
                        <Upload01Icon size={40} className="mx-auto text-blue-500 mb-2" />
                        <p className="text-blue-600 dark:text-blue-400 font-semibold">{t('sftp.status.dropToUpload')}</p>
                        <p className="text-blue-500/70 text-xs mt-1 font-mono">{path}</p>
                    </div>
                </div>
            )}

            {contextMenu && (
                <ContextMenu
                    x={contextMenu.x}
                    y={contextMenu.y}
                    items={menuItems}
                    onClose={() => setContextMenu(null)}
                />
            )}

            {bookmarkMenu && (
                <ContextMenu
                    x={bookmarkMenu.x}
                    y={bookmarkMenu.y}
                    items={bookmarkMenuItems}
                    onClose={() => setBookmarkMenu(null)}
                />
            )}

            {bookmarkDialog && (
                <PathBookmarkDialog
                    bookmark={bookmarkDialog.bookmark}
                    hostId={hostId}
                    hostName={hostName}
                    onSave={handleSaveBookmark}
                    onClose={() => setBookmarkDialog(null)}
                />
            )}

            {confirmState && (
                <ConfirmDialog {...confirmState} onCancel={() => setConfirmState(null)} />
            )}

            {conflict && (
                <ConflictDialog conflict={conflict} onRespond={respondToConflict} />
            )}

            {permissionsFor && (
                <PermissionsModal
                    entry={permissionsFor}
                    onApply={handleChmod}
                    onClose={() => setPermissionsFor(null)}
                />
            )}

            {propertiesFor && (
                <PropertiesModal
                    entry={propertiesFor}
                    path={pathOf(propertiesFor)}
                    onClose={() => setPropertiesFor(null)}
                />
            )}
        </div>
    );
}

export default memo(SftpView);
