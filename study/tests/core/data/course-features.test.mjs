import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courseFeatures, offers } from '../../../engine/core/data/course-features.js';
import { NAV_ITEMS } from '../../../engine/app/routes.js';

const FULL = {
  units: [
    { id: 'lec01', lesson: 'lessons/lec01.json', practice: 'practice/lec01.json', glossary: 'glossary/lec01.json' },
    { id: 'final01', lesson: 'lessons/final01.json', practice: 'practice/final01.json' },
  ],
  review: { cheatsheet: 'review/cheatsheet.json', toolkit: 'review/exam-toolkit.json', overview: 'review/course-overview.json' },
};

const FINAL_ONLY = {
  units: [
    { id: 'final01', lesson: 'lessons/final01.json' },
    { id: 'final02', lesson: 'lessons/final02.json', glossary: 'glossary/final02.json' },
  ],
  review: { cheatsheet: 'review/cheatsheet.json' },
};

test('a full course pack offers every feature', () => {
  assert.deepEqual(courseFeatures(FULL), { practice: true, glossary: true, cheatsheet: true, toolkit: true, overview: true });
});

test('a pack of final review units with glossaries and a cheat sheet offers only those', () => {
  assert.deepEqual(courseFeatures(FINAL_ONLY), { practice: false, glossary: true, cheatsheet: true, toolkit: false, overview: false });
});

test('missing or malformed course data offers nothing', () => {
  const none = { practice: false, glossary: false, cheatsheet: false, toolkit: false, overview: false };
  assert.deepEqual(courseFeatures(undefined), none);
  assert.deepEqual(courseFeatures({ units: 'lec01', review: ['cheatsheet'] }), none);
  assert.deepEqual(courseFeatures({ units: [null, { practice: '' }, { glossary: 3 }], review: { cheatsheet: '' } }), none);
});

test('offers checks one feature, a list of features, or nothing at all', () => {
  const features = courseFeatures(FINAL_ONLY);
  assert.equal(offers(features, undefined), true);
  assert.equal(offers(features, []), true);
  assert.equal(offers(features, 'glossary'), true);
  assert.equal(offers(features, 'practice'), false);
  assert.equal(offers(features, ['glossary', 'cheatsheet']), true);
  assert.equal(offers(features, ['cheatsheet', 'toolkit']), false);
  assert.equal(offers(undefined, 'glossary'), false);
});

test('navigation items need only known features, and a final-only pack keeps Learn, Glossary, Cards and Cheat sheet', () => {
  const known = Object.keys(courseFeatures(FULL));
  for (const item of NAV_ITEMS) {
    if (item.needs) assert.ok(known.includes(item.needs), `${item.id} needs unknown feature ${item.needs}`);
  }
  assert.deepEqual(NAV_ITEMS.filter((item) => offers(courseFeatures(FULL), item.needs)).map((item) => item.id),
    NAV_ITEMS.map((item) => item.id));
  assert.deepEqual(NAV_ITEMS.filter((item) => offers(courseFeatures(FINAL_ONLY), item.needs)).map((item) => item.id),
    ['home', 'learn', 'glossary', 'flashcards', 'cheatsheet']);
});
