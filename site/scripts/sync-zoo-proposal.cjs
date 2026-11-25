const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const defaultCaseStudyRoot = path.resolve(
  __dirname,
  '../../../invisible-lint/docs/case-studies/zoo/standards-discovery',
);
const caseStudyRoot = fs.realpathSync(path.resolve(
  process.env.ZOO_CASE_STUDY_ROOT || defaultCaseStudyRoot,
));
const outputPath = path.resolve(
  __dirname,
  '../src/data/zoo-proposal.generated.json',
);

const sources = {
  featureTemplate:
    'proof-of-concept/composable-style-guide/manual/templates/feature-overview-template.mdx',
  howToTemplate:
    'proof-of-concept/composable-style-guide/manual/templates/how-to-guide-template.mdx',
  applicationGlossary:
    'proof-of-concept/composable-style-guide/generated/application-terminology.mdx',
  kclGlossary:
    'proof-of-concept/composable-style-guide/generated/kcl-terminology.mdx',
  metadataReference:
    'proof-of-concept/composable-style-guide/generated/metadata-reference.mdx',
  sourceOwnership:
    'proof-of-concept/composable-style-guide/manual/documentation-source-ownership.mdx',
  validationCommands:
    'proof-of-concept/composable-style-guide/manual/validation-commands.mdx',
  documentationComponents:
    'proof-of-concept/composable-style-guide/manual/documentation-components.mdx',
  imagesAndScreenshots:
    'proof-of-concept/composable-style-guide/manual/images-and-screenshots.mdx',
  guideArchitecture: 'proposals/style-guide-information-architecture.md',
  existingExamples: 'proof-of-concept/existing-documentation-examples.md',
  beforeAfterExamples: 'proof-of-concept/before-and-after-examples.md',
  pageNarrative: 'portfolio/case-study.md',
  guideManifest:
    'proof-of-concept/composable-style-guide/generated/source-manifest.json',
};

function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function readSource(relativePath) {
  const absolutePath = path.join(caseStudyRoot, relativePath);
  if (!absolutePath.startsWith(`${caseStudyRoot}${path.sep}`) || fs.realpathSync(absolutePath) !== absolutePath) {
    throw new Error(`Expected an approved, non-symlink source: ${relativePath}`);
  }
  const content = fs.readFileSync(absolutePath, 'utf8');
  if (/^(?:#+ .*\b(?:cover letter|application responses|interview preparation)|Dear .{0,40}\bhiring (?:team|manager)\b)/im.test(content)) {
    throw new Error(`Private application content in source: ${relativePath}`);
  }
  return content;
}

function splitCells(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim().replaceAll('`', ''));
}

function parseTable(markdown, heading) {
  const start = markdown.indexOf(heading);
  if (start === -1) throw new Error(`Cannot find table heading: ${heading}`);
  const lines = markdown.slice(start).split('\n');
  const tableStart = lines.findIndex((line) => line.trim().startsWith('|'));
  if (tableStart === -1) throw new Error(`Cannot find table after: ${heading}`);
  const tableLines = [];
  for (const line of lines.slice(tableStart)) {
    if (!line.trim().startsWith('|')) break;
    tableLines.push(line);
  }
  if (tableLines.length < 3) throw new Error(`Table is incomplete after: ${heading}`);
  const headers = splitCells(tableLines[0]);
  return tableLines.slice(2).map((line) => {
    const values = splitCells(line);
    return Object.fromEntries(headers.map((header, index) => [header, values[index] || '']));
  });
}

function extractReusableSource(markdown) {
  const sectionStart = markdown.indexOf('## Reusable MDX');
  const section = markdown.slice(sectionStart);
  const match = section.match(/```mdx\n([\s\S]*?)\n```/);
  if (!match) throw new Error('Cannot find reusable MDX source.');
  return match[1];
}

function parseApplicationGlossary(markdown) {
  const entries = [];
  const matches = [...markdown.matchAll(/^## (.+)\n\n([^\n]+)$/gm)];
  for (const match of matches) {
    entries.push({term: match[1].trim(), definition: match[2].trim()});
  }
  return entries;
}

function parseKclGlossary(markdown) {
  const entries = [];
  const sections = markdown.split(/^### /m).slice(1);
  for (const section of sections) {
    const [groupLine, ...bodyLines] = section.split('\n');
    const group = groupLine.trim();
    const body = bodyLines.join('\n');
    const termMatches = [...body.matchAll(/^\*\*(.+?)\*\*:\n([^\n]+)(?:\n_Avoid_: ([^\n]+))?/gm)];
    for (const match of termMatches) {
      entries.push({
        group,
        term: match[1].trim(),
        definition: match[2].trim(),
        avoid: match[3]?.trim() || null,
      });
    }
  }
  return entries;
}

const contents = Object.fromEntries(
  Object.entries(sources).map(([key, relativePath]) => [key, readSource(relativePath)]),
);
const guideManifest = JSON.parse(contents.guideManifest);
const publicRepositories = new Set(['KittyCAD/documentation', 'KittyCAD/modeling-app']);
for (const {repository, revision} of guideManifest.inputs) {
  if (!publicRepositories.has(repository) || !/^[a-f0-9]{40}$/.test(revision)) {
    throw new Error('The guide manifest must identify public Zoo source revisions.');
  }
}

const output = {
  schemaVersion: 1,
  label: 'Generated content snapshot for the Zoo documentation proposal page',
  sourceReviewDate: '2026-11-25',
  revisions: Object.fromEntries(
    guideManifest.inputs.map((input) => [input.repository, input.revision]),
  ),
  sourceFiles: Object.entries(sources).map(([key, relativePath]) => ({
    key,
    path: relativePath,
    sha256: sha256(contents[key]),
  })),
  applicationGlossary: parseApplicationGlossary(contents.applicationGlossary),
  kclGlossary: parseKclGlossary(contents.kclGlossary),
  metadataFields: parseTable(contents.metadataReference, '| Field |'),
  ownershipRows: parseTable(contents.sourceOwnership, '| Documentation |'),
  validationRows: parseTable(contents.validationCommands, '| Command |'),
  componentRows: parseTable(contents.documentationComponents, '| Component |'),
  templates: {
    feature: extractReusableSource(contents.featureTemplate),
    howTo: extractReusableSource(contents.howToTemplate),
  },
  sourceLinks: {
    documentationOwnership:
      'https://github.com/KittyCAD/documentation/blob/7ef08f31fb1d51e40941bd226048e1b24e8d6309/README.md#L8-L25',
    applicationGlossary:
      'https://github.com/KittyCAD/modeling-app/blob/6d9115b01dced7557035def5a9e17112ba810152/src/GLOSSARY.md',
    kclGlossary:
      'https://github.com/KittyCAD/modeling-app/blob/6d9115b01dced7557035def5a9e17112ba810152/rust/GLOSSARY.md',
    metadataSchema:
      'https://github.com/KittyCAD/documentation/blob/7ef08f31fb1d51e40941bd226048e1b24e8d6309/contentlayer.config.js#L75-L140',
    imageGuidance:
      'https://github.com/KittyCAD/documentation/blob/7ef08f31fb1d51e40941bd226048e1b24e8d6309/README.md#L36-L54',
  },
};

const snapshot = `${JSON.stringify(output, null, 2)}\n`;
if (/file:\/\/|\/(?:Users|home|private\/var)\/|[A-Z]:\\\\Users\\\\/i.test(snapshot)) {
  throw new Error('The proposal snapshot contains a local filesystem path.');
}

fs.mkdirSync(path.dirname(outputPath), {recursive: true});
fs.writeFileSync(outputPath, snapshot);
console.log(`Wrote ${path.relative(process.cwd(), outputPath)}`);
