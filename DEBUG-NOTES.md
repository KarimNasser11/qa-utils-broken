# Debug notes - qa-utils-broken (Assignment 6)

Environment: Node.js 22, npm 10, Vitest 3, TypeScript 5, Windows/macOS/Linux equivalent (Linux used here).
Starter repository as received: `npm test` green (3 files, 8 tests), `npm run demo` reproduces the three reports.

## Report 1 - checkout crashes for some coupon inputs

- **Symptom:** `npm run demo` stops with `TypeError: Cannot read properties of undefined (reading 'kind')`
  at `src/coupons.ts:15` when the code `save10` is used.
- **Root cause:** `applyCoupon` looks the code up directly with `COUPONS[code]`. The lookup table keys are
  upper case, and the requirement says codes ignore letter case and spaces, so `'save10'` and `' SAVE10 '` find
  nothing and the code then reads `.kind` on `undefined`. An unknown code also crashes with a `TypeError`
  instead of the `Error` the requirement asks for.
- **Fix:** normalise the input with `code.trim().toUpperCase()` before the lookup, and throw an `Error` when the
  lookup misses, with a message that says what happened, what was expected and what was received, including the
  received code: `applyCoupon failed: expected one of SAVE10, SAVE20, WELCOME50 but received "SAVE99"`.

## Report 2 - the product price label looks wrong

- **Symptom:** `getPriceLabel('P-100')` resolves to `EGP [object Promise]`.
- **Root cause:** `src/prices.ts` calls `fetchPrice(productId)` without `await`, so the template string
  interpolates the pending Promise object instead of the number.
- **Fix:** `const price = await fetchPrice(productId);`.

## Report 3 - exactly 10 items did not get the bulk discount

- **Symptom:** `bulkDiscountPercent(10)` returns 0 instead of 5.
- **Root cause:** `src/bulk.ts` tests `quantity > 10`, so the lower end of the 10-to-49 range is excluded.
  The requirement says both ends of each range are included.
- **Fix:** `quantity >= 10`.

## Tests added

`tests/bugfix.test.ts` adds 9 tests, at least three per report, six of them failing on the starter code (at least one per report) and three guarding behaviour that already worked:
lower-case and padded coupon codes, SAVE20, the WELCOME50 floor at 0, the unknown-code error and its message;
the resolved label for two products; the 10-item boundary plus 9 and 50 items.
Full suite after the fixes: **4 files, 17 tests, all passing** (evidence/tests-green.png).

## What is still outstanding

The assignment requires the fix to go through a GitHub pull request reviewed by another person and then merged
into main. The work is published at https://github.com/KarimNasser11/qa-utils-broken:

- `main` holds the starter exactly as delivered, with `npm test` green at 3 files and 8 tests;
- `fix/three-bug-reports` holds the three fixes, the 9 new tests and these notes, and is open as a pull request;
- the pull request is deliberately left **open and unmerged**: the review and the merge belong to the reviewer,
  so `evidence/pr-review.png` is still to be captured after that review.

## Reproduction commands

```
npm install
npm test          # green on the starter: this is why the developer said the library was fine
npm run demo      # reproduces all three reports
npx vitest run    # after the fixes: 17 tests pass
```
