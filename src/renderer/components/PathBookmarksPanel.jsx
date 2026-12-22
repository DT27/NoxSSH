import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import {
    Bookmark01Icon,
    Copy01Icon,
    Delete02Icon,
    Edit02Icon,
    GridViewIcon,
    LeftToRightListBulletIcon,
    Link01Icon,
    PlusSignIcon,
    SearchRemoveIcon,
} from 'hugeicons-react';
import ConfirmDialog from './ui/ConfirmDialog';
import ContextMenu from './ui/ContextMenu';
import EmptyFrame from './ui/EmptyFrame';
import SearchField from './ui/SearchField';
import SegmentedControl from './ui/SegmentedControl';
import { CollapsingButton } from './ui/Button';
import PathBookmarkDialog from './sftp/PathBookmarkDialog';
import PathBookmarkCard from './bookmarks/PathBookmarkCard';
import { usePathBookmarks } from '../hooks/usePathBookmarks';
import { toastOptions } from '../lib/toast';
import { useT } from '../i18n';
import { CARD_GRID } from '../lib/layout';
import { useFlipOrder } from '../hooks/useFlipOrder';
import useNarrow from '../hooks/useNarrow';

/**
 * The path bookmark library.
 *
 * A sibling of Hosts, Snippets and the keychain: a collection the user builds
 * up and reaches for, not a preference set once. Editing here writes straight
 * through, and every open palette and the SFTP bookmark menu is told, so a
 * bookmark changed in one place is current everywhere.
 */

const VIEW_KEY = 'bookmarks.view';
const COMPACT_AT = 360;

const VIEWS = [
    { value: 'grid', titleKey: 'hosts.viewGrid', icon: <GridViewIcon size={14} strokeWidth={2} /> },
    { value: 'list', titleKey: 'hosts.viewList', icon: <LeftToRightListBulletIcon size={14} strokeWidth={2} /> },
];

function PathBookmarksPanel({ isActive = true, reachedForPage = 0, allHosts = [] }) {
    const t = useT();
    const { bookmarks, loading, save, remove } = usePathBookmarks();
    const [editing, setEditing] = useState(null);
    const [confirming, setConfirming] = useState(null);
    const [contextMenu, setContextMenu] = useState(null);
    const [query, setQuery] = useState('');
    const [view, setView] = useState(() => (
        localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid'
    ));

    const searchRef = useRef(null);
    const [panelRef, cramped] = useNarrow(COMPACT_AT);

    useEffect(() => { localStorage.setItem(VIEW_KEY, view); }, [view]);

    // The editor belongs to this page. Home stays mounted behind a terminal
    // tab, so without this the dialog would sit over the shell you switched to.
    useEffect(() => {
        if (isActive) return;
        setEditing(null);
        setConfirming(null);
        setContextMenu(null);
    }, [isActive]);

    // Reaching for this page while standing on it asks for the confirm/context
    // menu over it to go.
    useEffect(() => {
        setConfirming(null);
        setContextMenu(null);
    }, [reachedForPage]);

    const hostNames = useMemo(() => {
        const map = new Map();
        for (const host of allHosts) {
            map.set(host.id, host.name || host.host || host.id);
        }
        return map;
    }, [allHosts]);

    const entries = useMemo(() => [...bookmarks]
        .sort((a, b) => (a.name || '').localeCompare(b.name || '')
            || (a.path || '').localeCompare(b.path || ''))
        .map((bookmark) => {
            const names = (bookmark.hostIds || [])
                .map(id => hostNames.get(id))
                .filter(Boolean);
            const scopeLabel = !bookmark.hostIds?.length
                ? t('bookmarks.dialog.scopeAll')
                : names.length > 0
                    ? names.join(', ')
                    : t('bookmarks.palette.scoped');
            return { bookmark, names, scopeLabel };
        }), [bookmarks, hostNames, t]);

    const searching = query.trim().length > 0;

    const visible = useMemo(() => {
        const needle = query.trim().toLowerCase();
        if (!needle) return entries;

        return entries.filter(({ bookmark, names }) => [
            bookmark.name,
            bookmark.path,
            ...names,
        ].filter(Boolean).join(' ').toLowerCase().includes(needle));
    }, [entries, query]);

    const gridRef = useRef(null);
    const orderKey = useMemo(() => visible.map(entry => entry.bookmark.id).join(), [visible]);
    useFlipOrder(gridRef, orderKey, { resetKey: view });

    /* ------------------------------------------------------------------ *
     * Actions
     * ------------------------------------------------------------------ */

    const handleSave = useCallback(async (record) => {
        const isEdit = Boolean(record.id);
        const saved = await save(record);
        const name = saved?.name || record.name;
        toast.success(
            isEdit ? t('bookmarks.toast.updated') : t('bookmarks.toast.added'),
            toastOptions({ duration: 1800 })
        );
        return name;
    }, [save, t]);

    const handleDuplicate = useCallback(async (bookmark) => {
        const { id, ...rest } = bookmark;
        const name = `${bookmark.name} ${t('bookmarks.copySuffix')}`;
        await save({ ...rest, name });
        toast.success(t('bookmarks.toast.duplicated', { name }), toastOptions({ duration: 2200 }));
    }, [save, t]);

    const handleCopyPath = useCallback(async (bookmark) => {
        try {
            await navigator.clipboard.writeText(bookmark.path);
            toast.success(t('bookmarks.toast.copied'), toastOptions({ duration: 1600 }));
        } catch {
            // Clipboard may be unavailable; nothing useful to say.
        }
    }, [t]);

    const handleDelete = useCallback((bookmark) => {
        setConfirming({
            title: t('bookmarks.confirm.deleteTitle'),
            message: t('bookmarks.confirm.deleteMessage', { name: bookmark.name }),
            confirmLabel: t('bookmarks.confirm.deleteLabel'),
            onConfirm: async () => {
                setConfirming(null);
                await remove(bookmark.id);
                toast.success(
                    t('bookmarks.toast.removed', { name: bookmark.name }),
                    toastOptions({ duration: 2200 })
                );
            },
        });
    }, [remove, t]);

    /* ------------------------------------------------------------------ *
     * Keyboard
     * ------------------------------------------------------------------ */

    useEffect(() => {
        if (!isActive) return;

        const handler = (event) => {
            if (event.defaultPrevented) return;
            const typing = event.target?.closest?.('input, textarea, select, [contenteditable="true"]');

            if (((event.ctrlKey || event.metaKey) && event.key === 'f' && !event.altKey)
                || (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey)) {
                event.preventDefault();
                searchRef.current?.focus();
                searchRef.current?.select();
            }
        };

        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [isActive]);

    const handleSearchKeyDown = useCallback((event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        if (query) setQuery('');
        else event.currentTarget.blur();
    }, [query]);

    const contextMenuItems = useMemo(() => {
        if (!contextMenu) return [];
        const bookmark = contextMenu.bookmark;
        return [
            {
                label: t('common.edit'),
                icon: <Edit02Icon size={16} strokeWidth={2} />,
                onClick: () => setEditing(bookmark),
            },
            {
                label: t('bookmarks.actions.duplicate'),
                icon: <Copy01Icon size={16} strokeWidth={2} />,
                onClick: () => handleDuplicate(bookmark),
            },
            {
                label: t('bookmarks.actions.copyPath'),
                icon: <Link01Icon size={16} strokeWidth={2} />,
                onClick: () => handleCopyPath(bookmark),
            },
            { type: 'separator' },
            {
                label: t('common.delete'),
                icon: <Delete02Icon size={16} strokeWidth={2} />,
                onClick: () => handleDelete(bookmark),
                danger: true,
            },
        ];
    }, [contextMenu, handleCopyPath, handleDelete, handleDuplicate, t]);

    return (
        <div ref={panelRef} className="flex flex-col gap-4 h-full min-h-0" id="bookmarks-panel">
            <div className="flex flex-wrap items-center gap-2 shrink-0">
                <SearchField
                    ref={searchRef}
                    value={query}
                    onChange={setQuery}
                    onKeyDown={handleSearchKeyDown}
                    ariaLabel={t('bookmarks.palette.search')}
                    placeholder={t('bookmarks.palette.search')}
                />

                <div className="flex items-center gap-2 shrink-0 ml-auto">
                    <SegmentedControl
                        segments={VIEWS.map(entry => ({ ...entry, title: t(entry.titleKey) }))}
                        value={view}
                        onChange={setView}
                        ariaLabel={t('hosts.layout')}
                    />
                    <span className="w-px h-6 bg-gray-200 dark:bg-surface-control mx-0.5" aria-hidden="true" />
                    <CollapsingButton
                        compact={cramped}
                        onClick={() => setEditing({})}
                        label={t('bookmarks.panel.new')}
                        icon={<PlusSignIcon size={16} strokeWidth={2.5} />}
                    />
                </div>
            </div>

            {searching && (
                <p className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
                    {t('common.filtered')}{' '}
                    <button
                        type="button"
                        onClick={() => setQuery('')}
                        className="font-medium text-gray-900 dark:text-white hover:underline"
                    >
                        {t('common.clear')}
                    </button>
                </p>
            )}

            <div className="flex-1 min-h-0 overflow-y-auto -mx-2 px-2 pb-1">
                {loading ? (
                    <p className="px-3 py-6 text-center text-[13px] text-gray-500 dark:text-gray-400">
                        {t('common.loading')}
                    </p>
                ) : visible.length === 0 ? (
                    <EmptyFrame
                        icon={searching
                            ? <SearchRemoveIcon size={28} strokeWidth={1.5} />
                            : <Bookmark01Icon size={28} strokeWidth={1.5} />}
                        title={searching ? t('common.noMatchesTitle') : t('bookmarks.palette.emptyTitle')}
                        note={searching
                            ? t('common.noMatches', { query: query.trim() })
                            : t('bookmarks.palette.emptyNote')}
                    />
                ) : (
                    <div ref={gridRef} className={view === 'list' ? 'flex flex-col gap-1.5' : CARD_GRID}>
                        {visible.map(({ bookmark, scopeLabel }) => (
                            <PathBookmarkCard
                                key={bookmark.id}
                                bookmark={bookmark}
                                scopeLabel={scopeLabel}
                                view={view}
                                onEdit={() => setEditing(bookmark)}
                                onDuplicate={() => handleDuplicate(bookmark)}
                                onCopyPath={() => handleCopyPath(bookmark)}
                                onDelete={() => handleDelete(bookmark)}
                                onContextMenu={(event) => {
                                    event.preventDefault();
                                    setContextMenu({
                                        x: event.clientX,
                                        y: event.clientY,
                                        bookmark,
                                    });
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>

            {editing && (
                <PathBookmarkDialog
                    bookmark={editing.id ? editing : null}
                    hosts={allHosts}
                    onSave={handleSave}
                    onClose={() => setEditing(null)}
                />
            )}

            {confirming && (
                <ConfirmDialog {...confirming} onCancel={() => setConfirming(null)} />
            )}

            {contextMenu && (
                <ContextMenu
                    x={contextMenu.x}
                    y={contextMenu.y}
                    items={contextMenuItems}
                    onClose={() => setContextMenu(null)}
                />
            )}
        </div>
    );
}

export default memo(PathBookmarksPanel);
