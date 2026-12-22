/**
 * Renderer-side view of a path bookmark.
 *
 * The shape mirrors `src/main/path-bookmark-config.js`, restated here rather
 * than shared because the renderer is sandboxed and cannot reach main-process
 * modules. Main stays the authority and normalises again before anything is
 * written to disk.
 */

export const MAX_PATH_LENGTH = 4096;

export const emptyPathBookmark = () => ({
    name: '',
    path: '',
    hostIds: [],
});

export function validatePathBookmark(bookmark) {
    if (!String(bookmark?.path || '').trim()) return 'Path is required';
    return '';
}

/** An empty `hostIds` means every host; otherwise the host has to be named. */
export const matchesHost = (bookmark, hostId) =>
    !bookmark.hostIds?.length || (hostId ? bookmark.hostIds.includes(hostId) : false);

/**
 * The bookmarks available on a host, filtered by the query. A bookmark list is
 * small, so an ordered substring pass is all the ranking it needs: name first,
 * then the path itself.
 */
export function filterBookmarks(bookmarks, { hostId, query = '' } = {}) {
    const available = bookmarks.filter(bookmark => matchesHost(bookmark, hostId));
    const needle = query.trim().toLowerCase();
    if (!needle) return available;

    return available
        .map((bookmark, index) => ({
            bookmark,
            index,
            rank: bookmark.name.toLowerCase().includes(needle) ? 2
                : bookmark.path.toLowerCase().includes(needle) ? 1
                : 0,
        }))
        .filter(entry => entry.rank > 0)
        .sort((a, b) => b.rank - a.rank || a.index - b.index)
        .map(entry => entry.bookmark);
}

/**
 * Wrap a path for a `cd` command: single quotes beat every other quoting,
 * needing only the quote itself escaped, which the shell's own idiom does.
 */
export const cdCommand = (path) => `cd '${String(path).replace(/'/g, `'\\''`)}'`;
