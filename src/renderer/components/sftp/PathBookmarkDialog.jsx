import { useState } from 'react';
import { Bookmark01Icon } from 'hugeicons-react';
import Dialog, { DialogButton } from '../ui/Dialog';
import Field from '../ui/Field';
import SegmentedControl from '../ui/SegmentedControl';
import { emptyPathBookmark, validatePathBookmark } from '../../lib/path-bookmarks';
import { useT } from '../../i18n';

/**
 * Add or edit a path bookmark: the path, an optional display name (the path's
 * tail is shown without one), and whether it is offered on every host or only
 * the one it was saved from.
 *
 * Shared by the SFTP toolbar and the terminal palette, which is why the scope
 * choice only appears when a host is around to narrow to.
 */
export default function PathBookmarkDialog({ bookmark, hostId, hostName, onSave, onClose }) {
    const t = useT();
    const editing = Boolean(bookmark?.id);
    const [draft, setDraft] = useState(() => bookmark
        ? { name: bookmark.name || '', path: bookmark.path || '', hostIds: bookmark.hostIds || [] }
        : emptyPathBookmark());
    const [problem, setProblem] = useState('');
    const scoped = draft.hostIds.length > 0;

    const change = (patch) => {
        setDraft(current => ({ ...current, ...patch }));
        setProblem('');
    };

    const submit = async () => {
        const error = validatePathBookmark(draft);
        if (error) {
            setProblem(t('bookmarks.error.required'));
            return;
        }
        await onSave({
            ...bookmark,
            name: draft.name.trim(),
            path: draft.path.trim(),
            hostIds: scoped && hostId ? [hostId] : [],
        });
        onClose();
    };

    return (
        <Dialog
            title={editing ? t('bookmarks.dialog.titleEdit') : t('bookmarks.dialog.titleNew')}
            subtitle={t('bookmarks.dialog.subtitle')}
            icon={<Bookmark01Icon size={22} strokeWidth={2} className="text-gray-400" />}
            onClose={onClose}
            footer={
                <>
                    <DialogButton onClick={onClose}>{t('common.cancel')}</DialogButton>
                    <DialogButton variant="primary" onClick={submit} disabled={!draft.path.trim()}>
                        {editing ? t('common.save') : t('bookmarks.dialog.add')}
                    </DialogButton>
                </>
            }
        >
            <div className="flex flex-col gap-3 py-1">
                <Field label={t('bookmarks.dialog.path')} hint={t('bookmarks.dialog.pathHint')}>
                    <input
                        data-autofocus
                        value={draft.path}
                        onChange={(event) => change({ path: event.target.value })}
                        onKeyDown={(event) => { if (event.key === 'Enter') submit(); }}
                        placeholder="/var/www"
                        spellCheck={false}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-surface-control bg-gray-50 dark:bg-surface-base text-gray-900 dark:text-white text-sm font-mono outline-none focus:border-gray-400 dark:focus:border-neutral-600"
                    />
                </Field>

                <Field label={t('bookmarks.dialog.name')} hint={t('bookmarks.dialog.nameHint')}>
                    <input
                        value={draft.name}
                        onChange={(event) => change({ name: event.target.value })}
                        onKeyDown={(event) => { if (event.key === 'Enter') submit(); }}
                        placeholder={t('bookmarks.dialog.namePlaceholder')}
                        spellCheck={false}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-surface-control bg-gray-50 dark:bg-surface-base text-gray-900 dark:text-white text-sm outline-none focus:border-gray-400 dark:focus:border-neutral-600"
                    />
                </Field>

                {hostId && (
                    <Field label={t('bookmarks.dialog.scope')}>
                        <SegmentedControl
                            ariaLabel={t('bookmarks.dialog.scope')}
                            size="sm"
                            value={scoped ? 'host' : 'all'}
                            onChange={(value) => change({ hostIds: value === 'host' ? [hostId] : [] })}
                            segments={[
                                { value: 'all', label: t('bookmarks.dialog.scopeAll') },
                                { value: 'host', label: hostName || t('bookmarks.dialog.scopeHost') },
                            ]}
                        />
                    </Field>
                )}

                {problem && (
                    <p className="text-xs text-red-500">{problem}</p>
                )}
            </div>
        </Dialog>
    );
}
