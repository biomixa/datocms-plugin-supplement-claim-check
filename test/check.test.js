import test from 'node:test';
import assert from 'node:assert/strict';
import { check, plain } from '../src/check.js';
const words = (t) => check(t).found.map((f) => f.word.toLowerCase());
const DISC = 'These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.';
test('flags disease claims', () => {
  assert.deepEqual(words('Prevents the flu and treats arthritis.'), ['prevents', 'flu', 'treats', 'arthritis']);
  assert.deepEqual(words('Clinically proven and FDA approved'), ['clinically proven', 'fda approved']);
});
test('leaves ordinary copy alone', () => {
  assert.deepEqual(words('Unflavored powder. Supports normal immune function. A sweet treatise on fluffy milk foam; secure lid.'), []);
});
test('disclaimer is recognised and not flagged', () => {
  const r = check(`<p>Mixes into cold milk.</p><p><em>${DISC}</em></p>`);
  assert.equal(r.disclaimer, true); assert.deepEqual(r.found, []);
  assert.equal(check('This statement has not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.').disclaimer, true);
});
test('half a disclaimer does not count', () => assert.equal(check('These statements have not been evaluated by the Food and Drug Administration.').disclaimer, false));
test('empty and html', () => { assert.equal(check('').empty, true); assert.equal(check(null).empty, true); assert.equal(plain('<b>a</b>&nbsp;b'), 'a b'); });
