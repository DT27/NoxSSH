/**
 * Path bookmark records: normalisation and validation.
 *
 * `path-bookmark-config.js` has no dependencies, so nothing needs stubbing
 * here — same shape of test as `snippets.test.js`.
 */
const path = require('path');
const assert = require('assert');

const {
    normalizePathBookmark,
    normalizePathBookmarks,
    validatePathBookmark,
} = require(path.join(__dirname, '..', 'src', 'main', 'path-bookmark-config.js'));

let passed = 0;
const check = (label, fn) => {
    try {
        fn();
        console.log(`  ok   ${label}`);
        passed++;
    } catch (error) {
        console.log(`  FAIL ${label}`);
        console.log(`       ${error.message}`);
        process.exitCode = 1;
    }
};

/* ---------------- record shape ---------------- */

console.log('\npath bookmark records');

check('a bookmark gets an id when none is given', () => {
    const record = normalizePathBookmark({ path: '/var/www' });
    assert.ok(record.id.startsWith('pathbm-'));
});

check('a bookmark keeps a given id', () => {
    const record = normalizePathBookmark({ id: 'pathbm-x', path: '/var/www' });
    assert.strictEqual(record.id, 'pathbm-x');
});

check('a missing name falls back to the path tail', () => {
    const record = normalizePathBookmark({ path: '/var/www/html' });
    assert.strictEqual(record.name, 'html');
});

check('a trailing slash does not leave an empty name', () => {
    const record = normalizePathBookmark({ path: '/var/www/' });
    assert.strictEqual(record.name, 'www');
});

check('the root path names itself', () => {
    const record = normalizePathBookmark({ path: '/' });
    assert.strictEqual(record.name, '/');
});

check('host scoping is a deduplicated list; empty means every host', () => {
    const record = normalizePathBookmark({
        path: '/srv',
        hostIds: ['h1', 'h1', ' h2 ', null],
    });
    assert.deepStrictEqual(record.hostIds, ['h1', 'h2']);
    assert.deepStrictEqual(normalizePathBookmark({ path: '/srv' }).hostIds, []);
});

check('an over-long path is cut off', () => {
    const record = normalizePathBookmark({ path: '/' + 'a'.repeat(5000) });
    assert.ok(record.path.length <= 4096);
});

check('normalising a list normalises every record', () => {
    const list = normalizePathBookmarks([{ path: '/a' }, null, { path: '/b' }]);
    assert.strictEqual(list.length, 2);
});

/* ---------------- validation ---------------- */

console.log('\nvalidation');

check('a bookmark needs a path', () => {
    assert.strictEqual(validatePathBookmark({ path: '' }), 'Path is required');
    assert.strictEqual(validatePathBookmark({ path: '   ' }), 'Path is required');
    assert.strictEqual(validatePathBookmark({}), 'Path is required');
});

check('a path with a name validates', () => {
    assert.strictEqual(validatePathBookmark({ path: '/var/www' }), '');
});

/* ---------------- round trip ---------------- */

console.log('\nround trip');

check('normalising a normalised bookmark is stable', () => {
    const first = normalizePathBookmark({
        id: 'pathbm-1',
        name: 'web',
        path: '/var/www',
        hostIds: ['h1'],
    });
    assert.deepStrictEqual(normalizePathBookmark(first), first);
});

console.log(`\n${passed} checks passed`);
