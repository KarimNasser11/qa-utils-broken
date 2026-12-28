import { describe, expect, it } from 'vitest';
import { applyCoupon } from '../src/coupons';
import { bulkDiscountPercent } from '../src/bulk';
import { getPriceLabel } from '../src/prices';

// These tests reproduce the three bug reports and would have failed on the starter code.

describe('Report 1: checkout crashes for some coupon inputs (R1)', () => {
  it('accepts a lower-case code the same as the upper-case code', () => {
    expect(applyCoupon(1000, 'save10')).toBe(900);
  });

  it('accepts a code with spaces around it', () => {
    expect(applyCoupon(1000, ' SAVE10 ')).toBe(900);
  });

  it('applies SAVE20 as 20 percent off', () => {
    expect(applyCoupon(500, 'SAVE20')).toBe(400);
  });

  it('never returns a negative total for WELCOME50', () => {
    expect(applyCoupon(30, 'WELCOME50')).toBe(0);
  });

  it('throws an Error that names the received code for an unknown code', () => {
    expect(() => applyCoupon(1000, 'SAVE99')).toThrowError(/SAVE99/);
    expect(() => applyCoupon(1000, 'SAVE99')).toThrow(Error);
  });
});

describe('Report 2: price label on the product page looks wrong (R3)', () => {
  it('resolves the label with the price, not a promise', async () => {
    await expect(getPriceLabel('P-100')).resolves.toBe('EGP 1299');
  });

  it('resolves the label for a second product', async () => {
    await expect(getPriceLabel('P-200')).resolves.toBe('EGP 450');
  });
});

describe('Report 3: exactly 10 items did not get the bulk discount (R2)', () => {
  it('gives 5 percent at exactly 10 items', () => {
    expect(bulkDiscountPercent(10)).toBe(5);
  });

  it('gives 0 at 9 items and 10 at 50 items', () => {
    expect(bulkDiscountPercent(9)).toBe(0);
    expect(bulkDiscountPercent(50)).toBe(10);
  });
});
