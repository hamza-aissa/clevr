import assert from 'node:assert/strict';
import test from 'node:test';
import { getViewportClarity } from '../lib/viewport-clarity.js';

test('reading-area text stays completely sharp, including tall blocks', () => {
  for (const height of [667, 844, 1000]) {
    assert.equal(getViewportClarity(height * .3, height * .7, height), 1);
    assert.equal(getViewportClarity(128, height - 128, height), 1);
    assert.equal(getViewportClarity(-200, height + 200, height), 1);
    assert.equal(getViewportClarity(10, 240, height), 1);
    assert.equal(getViewportClarity(height - 240, height - 10, height), 1);
  }
});

test('blur is symmetric and limited to the outer screen edges', () => {
  assert.equal(getViewportClarity(-40, 110, 1000), .5);
  assert.equal(getViewportClarity(890, 1040, 1000), .5);
  assert.equal(getViewportClarity(-100, -1, 1000), 0);
  assert.equal(getViewportClarity(1001, 1100, 1000), 0);
  assert.equal(getViewportClarity(-40, 220, 1000), 1);
  assert.equal(getViewportClarity(780, 1040, 1000), 1);
});
