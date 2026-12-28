# Fault log - proving the new tests catch the original bugs

Each fault re-introduces one original bug in the fixed code, the suite is run, and the failing assertion is
recorded. The code is then restored and the suite re-run until it is green.

| # | File | Seeded change (the original bug) | Test that failed | Failure message |
|---|---|---|---|---|
| F1 | src/coupons.ts | `const normalised = code.trim().toUpperCase(); const coupon = COUPONS[normalised];` replaced by `const coupon = COUPONS[code];` | tests/bugfix.test.ts > Report 1 > "accepts a lower-case code the same as the upper-case code" and "accepts a code with spaces around it" | FAIL - the lookup returns undefined for `save10`, so the call throws instead of returning 900 |
| F2 | src/bulk.ts | `if (quantity >= 10)` changed back to `if (quantity > 10)` | tests/bugfix.test.ts > Report 3 > "gives 5 percent at exactly 10 items" | `AssertionError: expected +0 to be 5` |
| F3 | src/prices.ts | `const price = await fetchPrice(productId);` changed back to `const price = fetchPrice(productId);` | tests/bugfix.test.ts > Report 2 > "resolves the label with the price, not a promise" and "resolves the label for a second product" | `AssertionError: expected 'EGP [object Promise]' to be 'EGP 1299'` (and the same for `'EGP 450'`) |

After F3 the code was restored and the full suite re-run: **4 files, 17 tests, all passing**.
