import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceLeitnerCard,
  buildPrintPageStyle,
  countWords,
  detectMissingCitations,
  filterAndSortDocuments,
  formatAcademicCitation,
  paginateItems,
  sanitizeExternalUrl,
  validateLegalUpload,
} from './logic';
import { STRUCTURAL_DOCUMENTS, INITIAL_FLASHCARDS } from '../data/seed';

test('validateLegalUpload accepts PDF, DOCX, TXT within limit and rejects unsupported or oversized files', () => {
  assert.equal(validateLegalUpload({ name: 'cours.pdf', size: 1024 }).valid, true);
  assert.equal(validateLegalUpload({ name: 'memoire.docx', size: 2048 }).canReadTextLocally, false);
  assert.equal(validateLegalUpload({ name: 'notes.txt', size: 512 }).canReadTextLocally, true);
  assert.equal(validateLegalUpload({ name: 'script.exe', size: 512 }).reason, 'unsupported_type');
  assert.equal(validateLegalUpload({ name: 'vide.pdf', size: 0 }).reason, 'empty_file');
  assert.equal(
    validateLegalUpload({ name: 'enorme.pdf', size: 16 * 1024 * 1024 }).reason,
    'file_too_large'
  );
});

test('filterAndSortDocuments filters by category, storageMode, referenceCode, and query', () => {
  const constitution = filterAndSortDocuments(
    STRUCTURAL_DOCUMENTS,
    { category: 'constitution' },
    'fr'
  );
  assert.equal(constitution.length, 1);
  assert.equal(constitution[0].referenceCode, 'TPL-CONST-DZ');

  const officialOnly = filterAndSortDocuments(
    STRUCTURAL_DOCUMENTS,
    { status: 'official' },
    'fr'
  );
  assert.ok(officialOnly.length >= 2);
  assert.ok(officialOnly.every((d) => d.verificationStatus === 'official'));

  const refMatch = filterAndSortDocuments(
    STRUCTURAL_DOCUMENTS,
    { referenceCode: 'JORADP' },
    'en'
  );
  assert.equal(refMatch.length, 1);
});

test('advanceLeitnerCard increments box on recall and resets to box 1 on miss', () => {
  const base = { ...INITIAL_FLASHCARDS[0], box: 2, nextReviewDayOffset: 3 };
  const advanced = advanceLeitnerCard(base, true);
  assert.equal(advanced.box, 3);
  assert.equal(advanced.nextReviewDayOffset, 7);

  const missed = advanceLeitnerCard(advanced, false);
  assert.equal(missed.box, 1);
  assert.equal(missed.nextReviewDayOffset, 1);
});

test('detectMissingCitations flags legal mentions without explicit citations', () => {
  const sample =
    'Le décret exécutif précise la procédure administrative applicable dans ce cas. ' +
    'La loi n° 20-01 est mentionnée ici avec référence officielle (JORADP, 2020).';
  const flagged = detectMissingCitations(sample);
  assert.equal(flagged.length, 1);
  assert.ok(flagged[0].includes('décret exécutif'));
});

test('sanitizeExternalUrl blocks javascript: and invalid protocols', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '#');
  assert.equal(sanitizeExternalUrl('data:text/html,<h1>hi</h1>'), '#');
  assert.equal(sanitizeExternalUrl('https://www.joradp.dz'), 'https://www.joradp.dz/');
});

test('buildPrintPageStyle swaps dimensions for landscape and clamps margins/font size', () => {
  const portrait = buildPrintPageStyle({
    pageSelection: 'all',
    customRange: '',
    paperFormat: 'A4',
    orientation: 'portrait',
    marginMm: 20,
    fontSizePt: 11,
  });
  assert.equal(portrait.widthMm, 210);
  assert.equal(portrait.heightMm, 297);

  const landscape = buildPrintPageStyle({
    pageSelection: 'all',
    customRange: '',
    paperFormat: 'A4',
    orientation: 'landscape',
    marginMm: 100,
    fontSizePt: 3,
  });
  assert.equal(landscape.widthMm, 297);
  assert.equal(landscape.heightMm, 210);
  assert.equal(landscape.marginMm, 40);
  assert.equal(landscape.fontSizePt, 9);
});

test('formatAcademicCitation, countWords, and paginateItems work deterministically', () => {
  assert.equal(countWords('  Un   deux\ntrois  '), 3);
  const formatted = formatAcademicCitation({
    id: '1',
    author: 'SGG',
    title: 'Journal officiel',
    year: '2025',
    source: 'joradp.dz',
    type: 'text',
    verified: true,
  });
  assert.equal(formatted, 'SGG, « Journal officiel », joradp.dz, 2025.');

  const page2 = paginateItems([1, 2, 3, 4, 5], 2, 2);
  assert.deepEqual(page2.items, [3, 4]);
  assert.equal(page2.totalPages, 3);
});
