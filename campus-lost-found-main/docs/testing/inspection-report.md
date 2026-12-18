# Source Code Inspection Report

- **Repository inspected:** https://github.com/becabal-dot/CampusLostFoundNode
- **Commit:** db495ad
- **Module(s):** `views/item-details.ejs`, `views/dashboard.ejs`, `config/db.js`
- **Date:** December 18, 2026
- **Duration:** 35 minutes
- **Author (their group):** becabal-dot

## Checklist Summary

- **a. Every SQL query parameterised:** N/A (view and DB config files only)
- **b. Every user value escaped on output (`<%= %>`, never `<%- %>`):** Pass (`<%-` is only used for `include('partials/nav')`; all user values use `<%= %>`)
- **c. Server-side validation on every input:** N/A (client-side `required` and `maxlength` present on claim form)
- **d. Role and ownership checked on every protected route:** Partial (see IN-01, IN-02)
- **e. Errors handled; nothing technical shown to the user:** Pass (uses `claimError` / `claimSuccess` alert blocks)
- **f. No secrets, keys, or credentials in the source or the history:** Partial (see IN-06 — weak SSL option in `main` block)
- **g. Names say what things are; no dead code:** Partial (see IN-03, IN-04, IN-05)
- **h. Functions do one thing and fit on one screen:** Pass
- **i. AI-generated sections identified and covered by tests:** N/A
- **j. Every requirement traceable to code and to a test:** Pass

## Findings

| Finding | Location (file:line) | Checklist item | Severity | Description | Evidence |
|---|---|---|---|---|---|
| IN-01 | `views/item-details.ejs` (`<form action="/item/.../claim">`) | c / d — Security & CSRF protection | Major | Claim `POST` form does not include a hidden `_csrf` token field. | `<form class="claim-form" action="/item/<%= itemId %>/claim" method="POST">` (no `<input type="hidden" name="_csrf" ...>`) |
| IN-02 | `views/item-details.ejs` (`canClaim` assignment, second block) | d — Role and ownership checked on every protected route | Major | Second `canClaim` declaration omits the `itemType === 'found'` check, allowing lost items to display the claim form if approved. | `const canClaim = Boolean(itemId && activeUser && isApproved && !isOwner);` |
| IN-03 | `views/item-details.ejs` (lines ~187–191) | g — Names say what things are; no dead code | Minor | Duplicate/unreachable `else if` branch checks ownership using `currentUser` even though `isOwner` was already checked above using `activeUser`. | `} else if (isOwner) { ... } else if (Number(currentItem.user_id) === Number(currentUser && currentUser.id)) {` |
| IN-04 | `views/item-details.ejs` (line 10) | g — Names say what things are; no dead code | Trivial | Invalid CSS universal selector (`-` instead of `*`). | `- { box-sizing: border-box; margin: 0; padding: 0; }` |
| IN-05 | `views/dashboard.ejs` (lines 7–10) | g — Names say what things are; no dead code | Major | Duplicate stylesheet links (`?v=18` and `?v=11`) loaded inside `<head>` with stray branch text. | `feature/ui-improvements <link rel="stylesheet" href="/css/app.css?v=18"> <link rel="stylesheet" href="/css/app.css?v=11"> main` |
| IN-06 | `config/db.js` (line 51) | e / f — Security & SSL configuration | Major | The `main` branch block sets `ssl: process.env.DB_SSL === 'true' ? {} : undefined`, which omits `rejectUnauthorized: true`, weakening TLS verification in production. | `ssl: process.env.DB_SSL === 'true' ? {} : undefined` |

## Summary

- **Critical:** 0 · **Major:** 4 · **Minor:** 1 · **Trivial:** 1
- **Recommendation:** Accept after fixes