import { useCallback, useState } from 'react';
import { Bookmark01Icon } from 'hugeicons-react';
import Dialog, { DialogButton } from '../ui/Dialog';
import Field from '../ui/Field';
import SegmentedControl from '../ui/SegmentedControl';
import Checkbox from '../ui/Checkbox';
import { emptyPathBookmark, validatePathBookmark } from '../../lib/path-bookmarks';
import { useT } from '../../i18n';

/**
 * Add or edit a path bookmark: the path, an optional display name (the path's
 * tail is shown without one), and whether it is offered on every host or only
 * the one(s) it was saved from.
 *
 * Shared by the SFTP toolbar, the terminal palette and the bookmarks panel.
 * The single-host callers pass `hostId`/`hostName` and get the simple choice;
 * the panel passes `hosts` and gets a checklist so one bookmark can be scoped
 * to several hosts.
 */
export default function PathBookmarkDialog({ bookmark, hostId, hostName, hosts = [], onSave, onClose }) {
    const t = useT();
    const editing = Boolean(bookmark?.id);
    const multiHost = Array.isArray(hosts) && hosts.length > 0;
    const hostOptions = multiHost
        ? hosts
        : (hostId ? [{ id: hostId, name: hostName || hostId }] : []);
    const [draft, setDraft] = useState(() => bookmark
        ? {
            name: bookmark.name || '',
            path: bookmark.path || '',
            hostIds: [...(bookmark.hostIds || [])],
        }
        : emptyPathBookmark());
    const [scopeMode, setScopeMode] = useState(() => (
        bookmark?.hostIds?.length ? 'specific' : 'all'
    ));
    const [problem, setProblem] = useState('');

    const change = (patch) => {
        setDraft(current => ({ ...current, ...patch }));
        setProblem('');
    };

    const selectScope = (mode) => {
        setScopeMode(mode);
        setProblem('');
        if (mode === 'all') {
            setDraft(current => ({ ...current, hostIds: [] }));
        } else if (draft.hostIds.length === 0 && !multiHost && hostId) {
            setDraft(current => ({ ...current, hostIds: [hostId] }));
        }
    };

    const toggleHost = useCallback((id) => {
        setDraft(current => ({
            ...current,
            hostIds: current.hostIds.includes(id)
                ? current.hostIds.filter(entry => entry !== id)
                : [...current.hostIds, id],
        }));
        setProblem('');
    }, []);

    const submit = async () => {
        const error = validatePathBookmark(draft);
        if (error) {
            setProblem(t('bookmarks.error.required'));
            return;
        }
        if (scopeMode === 'specific' && draft.hostIds.length === 0) {
            setProblem(t('bookmarks.dialog.noHostWarning'));
            return;
        }

        await onSave({
            ...bookmark,
            name: draft.name.trim(),
            path: draft.path.trim(),
            hostIds: scopeMode === 'specific' ? draft.hostIds : [],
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

                {hostOptions.length > 0 && (
                    <div className="flex flex-col gap-2">
                        <Field label={t('bookmarks.dialog.scope')}>
                            <SegmentedControl
                                ariaLabel={t('bookmarks.dialog.scope')}
                                size="sm"
                                value={scopeMode}
                                onChange={selectScope}
                                segments={multiHost
                                    ? [
                                        { value: 'all', label: t('bookmarks.dialog.scopeAll') },
                                        { value: 'specific', label: t('bookmarks.dialog.scopeSpecific') },
                                    ]
                                    : [
                                        { value: 'all', label: t('bookmarks.dialog.scopeAll') },
                                        { value: 'specific', label: hostName || t('bookmarks.dialog.scopeHost') },
                                    ]}
                            />
                        </Field>

                        {multiHost && scopeMode === 'specific' && (
                            <div className="max-h-56 overflow-y-auto rounded-xl border border-gray-200 dark:border-surface-control divide-y divide-gray-100 dark:divide-surface-control">
                                {hostOptions.map(host => (
                                    <Checkbox
                                        key={host.id}
                                        size="sm"
                                        checked={draft.hostIds.includes(host.id)}
                                        onChange={() => toggleHost(host.id)}
                                        label={host.name}
                                        description={`${host.username || ''}@${host.host || ''}`.replace(/^@/, '')}
                                        className="w-full px-3 py-2 hover:bg-gray-50 dark:hover:bg-surface-base transition-colors"
                                    />
                                ))}
                            </div>
                        )}

                        {scopeMode === 'specific' && draft.hostIds.length === 0 && (
                            <p className="text-xs text-amber-600 dark:text-amber-500">
                                {t('bookmarks.dialog.noHostWarning')}
                            </p>
                        )}
                    </div>
                )}

                {problem && (
                    <p className="text-xs text-red-500">{problem}</p>
                )}
            </div>
        </Dialog>
    );
}
