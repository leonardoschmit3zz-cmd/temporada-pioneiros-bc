import assert from 'node:assert/strict';
import test from 'node:test';
import { dailyFeed, datesBetween, quote } from './pricing.mjs';

const today = '2026-12-27';
const inventory = {
  version: 'test-only', fees_minor: 10001, tax_basis_points: 333,
  nights: {
    '2026-12-28': { available: true, min_nights: 2, rate_minor: 75000 },
    '2026-12-29': { available: true, min_nights: 1, rate_minor: 169800 },
    '2026-12-30': { available: false, min_nights: 1, rate_minor: 169800 },
  },
};

test('feed and quote return the same exact total over two rates', () => {
  const result = quote(inventory, '2026-12-28', '2026-12-30', today);
  const [day] = dailyFeed(inventory, '2026-12-28', '2026-12-29', today);
  assert.equal(result.lodging_minor, 244800);
  assert.equal(result.tax_minor, 8485);
  assert.equal(result.total_minor, 263286);
  assert.equal(day.price_total * 100, result.total_minor);
  assert.equal(day.check_out, '2026-12-30');
});

test('minimum, blocked, absent and past nights fail closed', () => {
  assert.equal(quote(inventory, '2026-12-28', '2026-12-29', today), null);
  assert.equal(quote(inventory, '2026-12-29', '2026-12-31', today), null);
  assert.equal(quote(inventory, '2026-12-31', '2027-01-01', today), null);
  assert.equal(quote(inventory, '2026-12-28', '2026-12-30', '2026-12-29'), null);
  assert.equal(dailyFeed(inventory, '2026-12-30', '2027-01-01', today)[0].price_total, null);
});

test('invalid calendar dates and reversed ranges are rejected', () => {
  assert.throws(() => datesBetween('2027-02-29', '2027-03-02'), RangeError);
  assert.throws(() => datesBetween('2026-12-30', '2026-12-29'), RangeError);
});
