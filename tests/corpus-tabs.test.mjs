/**
 * tests/corpus-tabs.test.mjs
 * Verifies corpus tab selection for supported routes.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';

const ts = createRequire(new URL('../config/package.json', import.meta.url))('typescript');
const { outputText } = ts.transpileModule(await readFile(new URL('../src/lib/corpus-tabs.ts', import.meta.url), 'utf8'), {
	compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { resolveCorpusTab: resCorpusTab } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

// Confirms shared URLs select supported tabs and malformed tabs use a safe default.

/*//////////////////////////////////////////////////
TESTS
//////////////////////////////////////////////////*/

test('selected corpus tabs hydrate from validated URL parameters', () => {
	assert.equal(resCorpusTab('?tab=Geographic', 'Chronological'), 'Geographic');
	assert.equal(resCorpusTab('?tab=Genealogical', 'Chronological'), 'Genealogical');
	assert.equal(resCorpusTab('?tab=Unknown', 'Chronological'), 'Chronological');
	assert.equal(resCorpusTab('', 'Unknown'), 'Chronological');
});
