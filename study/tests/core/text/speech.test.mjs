import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spokenText } from '../../../engine/core/text/speech.js';

test('the inference bar of a standard-form argument is not read aloud', () => {
  assert.equal(spokenText('P1) If P then Q.\nP2) P.\n--------\nC) Q.'), 'P1) If P then Q.\nP2) P.\nC) Q.');
  assert.equal(spokenText('P1) All F are G.\n  ——————  \nC) x is G.'), 'P1) All F are G.\nC) x is G.');
  assert.equal(spokenText('P1) A.\n───\nC) B.'), 'P1) A.\nC) B.');
});

test('dashes inside a sentence and markup are handled as before', () => {
  assert.equal(spokenText('No—the premises are false, a well-known point.'), 'No—the premises are false, a well-known point.');
  assert.equal(spokenText('**Valid** and `sound`'), 'Valid and sound');
  assert.equal(spokenText('Pages 3 - 4'), 'Pages 3 - 4');
});

test('empty or missing text gives nothing to read', () => {
  assert.equal(spokenText(undefined), '');
  assert.equal(spokenText('--------'), '');
});
