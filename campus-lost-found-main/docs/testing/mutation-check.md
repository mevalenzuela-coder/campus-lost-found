# Mutation Check Report — Final Laboratory 2

This report documents three intentional mutations introduced to verify that the automated test suite (`tests/validation.test.js` and `tests/routes.test.js`) detects real logic and security bugs.

## Summary

| ID | Target File | Mutation Description | Failing Test | Expected vs. Received | Status |
|---|---|---|---|---|---|
| **M1** | `lib/validation.js` | Changed `itemName.length > 150` to `>= 150` (off-by-one boundary bug) | `item_name boundary: 150 characters (exact maximum)` | Expected `true`, received `false` | Caught (1 failed, 21 passed) |
| **M2** | `app.js` | Commented out `req.session.user.role !== 'admin'` check in `requireAdmin` | `a regular user is refused the admin page with 403` | Expected `403`, received `200` | Caught (1 failed, 21 passed) |
| **M3** | `app.js` | Removed `AND user_id = ?` and `req.session.user.id` in `GET /items/:id/edit` | `user s2 cannot edit item 7, which belongs to s1` | Expected `404`, received `200` | Caught (1 failed, 21 passed) |

## Verification Details

### M1 — Validation Boundary (`lib/validation.js`)
- **Change:** Line 24 mutated from `} else if (itemName.length > 150) {` to `} else if (itemName.length >= 150) {`.
- **Result:** `tests/validation.test.js` failed on the exact maximum boundary test (`150 characters`), proving the boundary check works.
- **Restoration:** Reverted to `> 150` and confirmed `22 passed (22)`.

### M2 — Admin Authorization (`app.js`)
- **Change:** Temporarily commented out the role enforcement block inside `requireAdmin`.
- **Result:** `tests/routes.test.js` failed on `a regular user is refused the admin page with 403`.
- **Restoration:** Uncommented the role check and confirmed `22 passed (22)`.

### M3 — Item Ownership / Cross-Account Access (`app.js`)
- **Change:** Removed `AND user_id = ?` and `req.session.user.id` from the `GET /items/:id/edit` query.
- **Result:** `tests/routes.test.js` failed on `user s2 cannot edit item 7, which belongs to s1` (`AssertionError: expected 200 to be 404`).
- **Restoration:** Reverted the query and parameter array, and confirmed `22 passed (22)`.

## Final Test Suite Status
- **Command:** `npm test` (Vitest v5.1.2)
- **Test Files:** 2 passed (2)
- **Tests:** 22 passed (22) — 13 unit tests (`validation.test.js`) + 9 route tests (`routes.test.js`)
