import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    Search01Icon,
    Add01Icon,
    Folder01Icon,
    Delete02Icon,
} from 'hugeicons-react';
import { useEnterOn } from '../../hooks/useEnter';
import { PANE_OVERLAY_TOP } from '../../lib/layout';
import { usePathBookmarks } from '../../hooks/usePathBookmarks';
import { filterBookmarks } from '../../lib/path-bookmarks';
import Tooltip from '../ui/Tooltip';
import ContextMenu from '../ui/ContextMenu';
import PathBookmarkDialog from '../sftp/PathBookmarkDialog';
import { useT } from '../../i18n';

/**
 * Pick a bookmarked path and `cd` the shell into it.
 *
 * Hangs off the pane's own header like the snippet palette does: a jump
 * belongs to *one* session, and the shell stays visible behind the panel so
 * the destination reads as somewhere in this buffer. The list is shared with
 * the SFTP toolbar's bookmark menu — a path bookmarked in either place is
 * offered in both.
 */
export default function PathPalette({ hostId, hostName, cwd, onJump, onClose }) {
    const t = useT();
    const { bookmarks, loading, save, remove } = usePathBookmarks();
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const [editing, setEditing] = useState(null); // null | {} | bookmark
    const [contextMenu, setContextMenu] = useState(null);
    const panelRef = useRef(null);
    const inputRef = useRef(null);

    /** Fades in over the pane rather than appearing. See lib/enterMotion. */
    useEnterOn(panelRef, 'fade');

    const matches = useMemo(
        () => filterBookmarks(bookmarks, { hostId, query }),
        [bookmarks, hostId, query]
    );

    // Typing changes the list under the cursor, so the cursor goes back to the top.
    useEffect(() => setActiveIndex(0), [query, bookmarks.length]);

    useEffect(() => {
        if (!editing) inputRef.current?.focus({ preventScroll: true });
    }, [editing]);

    /**
     * Click anywhere else and it goes away, the way a menu does. The header
     * button carries `data-bookmark-trigger` and is skipped: without that, its
     * mousedown would close the panel and its click would immediately reopen
     * it. A dialog on top keeps the panel open underneath.
     */
    useEffect(() => {
        if (editing) return;

        const handlePointerDown = (event) => {
            if (panelRef.current?.contains(event.target)) return;
            if (event.target.closest?.('[data-bookmark-trigger]')) return;
            if (event.target.closest?.('[role="menu"]')) return;
            if (event.target.closest?.('[role="dialog"]')) return;
            onClose();
        };

        document.addEventListener('mousedown', handlePointerDown, true);
        return () => document.removeEventListener('mousedown', handlePointerDown, true);
    }, [onClose, editing]);

    const pick = useCallback((bookmark) => {
        if (!bookmark) return;
        onJump(bookmark.path);
        onClose();
    }, [onJump, onClose]);

    const handleDelete = useCallback(async (bookmark) => {
        await remove(bookmark.id);
    }, [remove]);

    const handleContextMenu = useCallback((event, bookmark) => {
        event.preventDefault();
        event.stopPropagation();
        setContextMenu({ x: event.clientX, y: event.clientY, bookmark });
    }, []);

    // Close context menu when clicking outside
    useEffect(() => {
        if (!contextMenu) return;
        const handleClick = () => setContextMenu(null);
        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
    }, [contextMenu]);

    const handleKeyDown = useCallback((event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onClose();
            return;
        }

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActiveIndex(index => (matches.length ? (index + 1) % matches.length : 0));
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActiveIndex(index => (matches.length ? (index - 1 + matches.length) % matches.length : 0));
        } else if (event.key === 'Enter') {
            event.preventDefault();
            pick(matches[activeIndex]);
        }
    }, [matches, activeIndex, pick, onClose]);

    const currentPath = String(cwd || '').trim();

    return (
        <div
            ref={panelRef}
            style={{ top: PANE_OVERLAY_TOP, maxHeight: `calc(100% - ${PANE_OVERLAY_TOP + 16}px)` }}
            className="absolute right-3 z-30 w-[26rem] max-w-[calc(100%-1.5rem)] flex flex-col
                rounded-xl bg-white/97 dark:bg-surface-raised/97 backdrop-blur
                border border-gray-200 dark:border-surface-control shadow-xl
                overflow-hidden"
            role="dialog"
            aria-label={t('bookmarks.palette.title')}
            onKeyDown={handleKeyDown}
        >
            <div className="flex items-center gap-2 px-3 h-10 border-b border-gray-100 dark:border-surface-control">
                <Search01Icon size={14} strokeWidth={2} className="shrink-0 text-gray-400" />
                <input
                    ref={inputRef}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={hostName ? t('bookmarks.palette.searchHost', { host: hostName }) : t('bookmarks.palette.search')}
                    spellCheck={false}
                    aria-label={t('bookmarks.palette.search')}
                    className="flex-1 bg-transparent outline-none text-sm text-gray-900 dark:text-white placeholder:text-gray-400"
                />
                {currentPath && !currentPath.startsWith('~') && (
                    <Tooltip label={t('bookmarks.menu.bookmarkCurrent')}>
                        <button
                            type="button"
                            onClick={() => setEditing({ name: '', path: currentPath, hostIds: [] })}
                            title={t('bookmarks.menu.bookmarkCurrent')}
                            aria-label={t('bookmarks.menu.bookmarkCurrent')}
                            className="shrink-0 px-1.5 h-6 flex items-center gap-1 rounded-md text-[11px] font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-surface-control transition-colors"
                        >
                            <Folder01Icon size={12} strokeWidth={2} />
                            {t('bookmarks.palette.bookmarkCurrentShort')}
                        </button>
                    </Tooltip>
                )}
                <Tooltip label={t('bookmarks.menu.new')}>
                    <button
                        type="button"
                        onClick={() => setEditing({})}
                        className="shrink-0 w-6 h-6 flex items-center justify-center rounded-md text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-surface-control transition-colors"
                    >
                        <Add01Icon size={14} strokeWidth={2.5} />
                    </button>
                </Tooltip>
                <span className="shrink-0 text-[10px] font-mono text-gray-400 dark:text-neutral-500">
                    Esc
                </span>
            </div>

            <div className="p-1.5 overflow-y-auto">
                {loading ? (
                    <p className="px-3 py-6 text-center text-[13px] text-gray-500 dark:text-gray-400">
                        …
                    </p>
                ) : matches.length === 0 ? (
                    <div className="px-4 py-6 text-center">
                        <p className="text-[13px] font-medium text-gray-700 dark:text-gray-300">
                            {bookmarks.length === 0 ? t('bookmarks.palette.emptyTitle') : t('common.noMatchesTitle')}
                        </p>
                        <p className="text-[11px] text-gray-500 dark:text-neutral-500 mt-1">
                            {bookmarks.length === 0
                                ? t('bookmarks.palette.emptyNote')
                                : t('bookmarks.palette.noMatchesNote')}
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-px">
                        {matches.map((bookmark, index) => (
                            <button
                                key={bookmark.id}
                                type="button"
                                onClick={() => pick(bookmark)}
                                onMouseMove={() => setActiveIndex(index)}
                                onContextMenu={(event) => handleContextMenu(event, bookmark)}
                                className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors ${
                                    index === activeIndex
                                        ? 'bg-blue-500 text-white'
                                        : 'bg-transparent hover:bg-gray-100 dark:hover:bg-surface-control'
                                }`}
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    <span className={`text-[13px] font-semibold truncate ${
                                        index === activeIndex ? 'text-white' : 'text-gray-900 dark:text-white'
                                    }`}>
                                        {bookmark.name}
                                    </span>
                                    {bookmark.hostIds?.length > 0 && (
                                        <span className={`shrink-0 text-[9px] uppercase tracking-wide px-1 py-px rounded border ${
                                            index === activeIndex
                                                ? 'text-blue-100 border-blue-300/60'
                                                : 'text-gray-500 dark:text-neutral-400 border-gray-300/70 dark:border-surface-control'
                                        }`}>
                                            {t('bookmarks.palette.scoped')}
                                        </span>
                                    )}
                                </div>
                                <div className={`text-[11px] font-mono truncate mt-0.5 ${
                                    index === activeIndex ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                                }`}>
                                    {bookmark.path}
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {matches.length > 0 && (
                <div className="px-3 py-1.5 border-t border-gray-100 dark:border-surface-control flex items-center justify-between text-[10px] text-gray-400 dark:text-neutral-500">
                    <span>{t('bookmarks.palette.moveHint')}</span>
                    <span>{matches.length} / {bookmarks.length}</span>
                </div>
            )}

            {contextMenu && (
                <ContextMenu
                    x={contextMenu.x}
                    y={contextMenu.y}
                    items={[
                        {
                            label: t('bookmarks.menu.delete'),
                            icon: <Delete02Icon size={16} strokeWidth={2} />,
                            danger: true,
                            onClick: () => handleDelete(contextMenu.bookmark),
                        },
                    ]}
                    onClose={() => setContextMenu(null)}
                />
            )}

            {editing && (
                <PathBookmarkDialog
                    bookmark={editing.id ? editing : null}
                    hostId={hostId}
                    hostName={hostName}
                    onSave={save}
                    onClose={() => setEditing(null)}
                />
            )}
        </div>
    );
}
