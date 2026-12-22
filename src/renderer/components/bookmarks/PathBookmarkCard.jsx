import { memo, useCallback } from 'react';
import {
    Bookmark01Icon,
    Copy01Icon,
    Delete02Icon,
    Edit02Icon,
    MoreVerticalIcon,
} from 'hugeicons-react';
import IconTile from '../hosts/IconTile';
import MenuButton from '../ui/MenuButton';
import { useT } from '../../i18n';

/**
 * One path bookmark, as a tile in the grid or a row in the list.
 *
 * Follows the same rule as the snippet card: the card opens the editor, and
 * the controls on it opt out of that click.
 */

const stop = (event) => event.stopPropagation();

function PathBookmarkCard({
    bookmark,
    scopeLabel,
    view = 'grid',
    onEdit,
    onDuplicate,
    onCopyPath,
    onDelete,
    onContextMenu,
}) {
    const t = useT();
    const isList = view === 'list';

    const handleClick = useCallback((event) => {
        if (event.target.closest('[data-action]')) return;
        onEdit();
    }, [onEdit]);

    const handleKeyDown = useCallback((event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onEdit();
    }, [onEdit]);

    const menuItems = [
        {
            label: t('common.edit'),
            icon: <Edit02Icon size={14} strokeWidth={2} />,
            onSelect: onEdit,
        },
        {
            label: t('bookmarks.actions.duplicate'),
            icon: <Copy01Icon size={14} strokeWidth={2} />,
            onSelect: onDuplicate,
        },
        {
            label: t('bookmarks.actions.copyPath'),
            icon: <Copy01Icon size={14} strokeWidth={2} />,
            onSelect: onCopyPath,
        },
        { separator: true },
        {
            label: t('common.delete'),
            icon: <Delete02Icon size={14} strokeWidth={2} />,
            danger: true,
            onSelect: onDelete,
        },
    ];

    return (
        <div
            data-card-id={bookmark.id}
            className={`org-card group relative cursor-pointer
                ${isList ? 'rounded-xl px-2.5 py-2' : 'rounded-2xl p-2.5'}`}
            role="button"
            tabIndex={0}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            onContextMenu={onContextMenu}
        >
            <div className="flex items-center gap-2.5">
                <IconTile size={isList ? 'sm' : 'md'}>
                    <span className="text-gray-500 dark:text-neutral-400">
                        <Bookmark01Icon size={isList ? 16 : 18} strokeWidth={2} />
                    </span>
                </IconTile>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm truncate leading-tight">
                            {bookmark.name}
                        </h3>
                        {scopeLabel && (
                            <span className="shrink-0 max-w-[45%] truncate text-[10px] px-1 py-px rounded border border-gray-200 dark:border-surface-control text-gray-500 dark:text-neutral-400">
                                {scopeLabel}
                            </span>
                        )}
                    </div>
                    <p className="text-[11px] font-mono text-gray-500 dark:text-gray-400 truncate leading-tight mt-0.5">
                        {bookmark.path}
                    </p>
                </div>

                <div
                    data-action="menu"
                    onClick={stop}
                    className="shrink-0 flex items-center opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity"
                >
                    <MenuButton
                        icon={<MoreVerticalIcon size={16} strokeWidth={2} />}
                        title={t('bookmarks.actions.menu')}
                        items={menuItems}
                    />
                </div>
            </div>
        </div>
    );
}

export default memo(PathBookmarkCard);
