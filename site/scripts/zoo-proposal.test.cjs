const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const siteDir = path.join(__dirname, '..');
const dataPath = path.join(siteDir, 'src', 'data', 'zoo-proposal.generated.json');
const pagePath = path.join(siteDir, 'src', 'pages', 'zoo', 'index.jsx');

test('keeps the Zoo proposal snapshot complete and source-attributed', () => {
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  assert.equal(data.schemaVersion, 1);
  assert.deepEqual(Object.keys(data.revisions).sort(), ['KittyCAD/documentation', 'KittyCAD/modeling-app']);
  assert.equal(data.sourceFiles.length, 14);
  assert.equal(new Set(data.sourceFiles.map((source) => source.path)).size, 14);
  for (const source of data.sourceFiles) {
    assert.match(source.sha256, /^[a-f0-9]{64}$/);
    assert.doesNotMatch(source.path, /^(?:\/|[A-Za-z]:\\)/);
  }

  assert.equal(data.applicationGlossary.length, 2);
  assert.ok(data.kclGlossary.length >= 10);
  assert.equal(data.metadataFields.length, 9);
  assert.equal(data.ownershipRows.length, 8);
  assert.equal(data.validationRows.length, 4);
  assert.equal(data.componentRows.length, 4);

  for (const template of Object.values(data.templates)) {
    assert.match(template, /^---\ntitle: [^\[\n]+\nexcerpt: [^\[\n]+/);
    assert.match(template, /^# sidebarPosition: 2$/m);
    assert.doesNotMatch(template, /^sidebarPosition: \[/m);
  }
});

test('keeps the Zoo proposal public page free of private and local-only content', () => {
  const page = fs.readFileSync(pagePath, 'utf8');
  const snapshot = fs.readFileSync(dataPath, 'utf8');

  assert.match(page, /Building on What Zoo Already Has/);
  assert.match(page, /Documentation standards often exist everywhere except in a style guide\./);
  assert.match(page, /Copy source/);
  assert.match(page, /Methodology, sources, and limits/);
  for (const content of [page, snapshot]) {
    assert.doesNotMatch(content, /file:\/\/|\/(?:Users|home|private\/var)\//i);
    assert.doesNotMatch(content, /\b(?:cover letter|application responses|interview preparation|hiring team)\b/i);
  }
});
