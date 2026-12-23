import { useCallback, useEffect, useState } from 'react';

/**
 * The path bookmark library.
 *
 * Mirrors `useSnippets`: the collection is global with no runtime in main
 * pushing updates, so the list is cached and every mounted copy of the hook
 * is told when it changes — bookmarking a path in the SFTP toolbar must reach
 * an open terminal palette without a remount.
 *
 * Every bridge call is guarded so a hot-reloaded renderer running against a
 * `window.api` that predates this feature degrades to an empty library.
 */

let cache = null;
const listeners = new Set();

function publish(list) {
    cache = list;
    for (const listener of listeners) listener(list);
}

async function reload() {
    if (!window.api?.pathBookmarks) return [];
    try {
        const list = (await window.api.pathBookmarks.list()) || [];
        publish(list);
        return list;
    } catch {
        publish([]);
        return [];
    }
}

/**
 * Drop the cached list and re-fetch it. Called after a backup restore or
 * data import rewrites the store on disk without going through this hook.
 */
export function refreshPathBookmarks() {
    return reload();
}

export function usePathBookmarks() {
    const [bookmarks, setBookmarks] = useState(() => cache || []);
    const [loading, setLoading] = useState(() => cache === null);

    useEffect(() => {
        listeners.add(setBookmarks);

        if (cache === null) {
            reload().finally(() => setLoading(false));
        } else {
            setBookmarks(cache);
            setLoading(false);
        }

        // A WebDAV pull or backup restore rewrites the store on disk without
        // this hook being aware — reload so a deleted bookmark disappears and
        // a restored one reappears, matching how useSessions refreshes hosts.
        const unsubscribe = window.api.webdavSync?.onState((state) => {
            if (state?.pulled) reload();
        });

        return () => {
            listeners.delete(setBookmarks);
            unsubscribe?.();
        };
    }, []);

    const save = useCallback(async (bookmark) => {
        if (!window.api?.pathBookmarks) return null;
        const saved = await window.api.pathBookmarks.save(bookmark);
        await reload();
        return saved;
    }, []);

    const remove = useCallback(async (bookmarkId) => {
        if (!window.api?.pathBookmarks) return false;
        await window.api.pathBookmarks.remove(bookmarkId);
        await reload();
        return true;
    }, []);

    return { bookmarks, loading, save, remove, refresh: reload };
}
