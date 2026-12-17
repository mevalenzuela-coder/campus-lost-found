# Triage Exercise (16-Hour Fix Window)

**Total Estimated Time of All 15 Defects:** 27.75 hours  
**Available Fixing Time:** 16 hours  
**Time Deferred:** 11.75 hours  

## Ordered Triage Table

| Order | ID | Defect Summary | Severity | Priority | Est. (h) | Running Total (h) | Decision |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | H-04 | Failed login writes typed password to server log | Critical | P1 | 1.0 | 1.0 | Fix |
| 2 | H-01 | Student opens another's request via URL id | Critical | P1 | 2.0 | 3.0 | Fix |
| 3 | H-11 | DB error shows full stack trace & DB user | Critical | P1 | 1.0 | 4.0 | Fix |
| 4 | H-05 | Request form has no CSRF token | Critical | P1 | 2.0 | 6.0 | Fix |
| 5 | H-12 | Logout is a GET link (CSRF logout via img tag) | Major | P1 | 1.0 | 7.0 | Fix |
| 6 | H-07 | Pressing F5 resubmits duplicate request | Major | P2 | 1.5 | 8.5 | Fix |
| 7 | H-14 | Queue shows UTC time instead of Philippine time | Major | P2 | 2.0 | 10.5 | Fix |
| 8 | H-09 | Staff queue takes 9s to load (NFR-01 requires 2s) | Major | P2 | 4.0 | 14.5 | Fix |
| 9 | H-10 | Stylesheet removes focus outlines on all pages | Minor | P2 | 0.5 | 15.0 | Fix |
| 10 | H-02 | Login page heading reads "Registar Office" | Trivial | P2 | 0.25 | 15.25 | Fix |
| --- | --- | **--- 16-HOUR CUTOFF LINE (15.25h used / 0.75h buffer) ---** | --- | --- | --- | --- | --- |
| 11 | H-13 | Long purpose pushes table off-screen on phones | Minor | P3 | 1.0 | 16.25 | Defer |
| 12 | H-06 | Status shown by colour alone; pills carry no text | Minor | P3 | 1.5 | 17.75 | Defer |
| 13 | H-08 | CSV export garbles ñ in Excel | Minor | P3 | 2.0 | 19.75 | Defer |
| 14 | H-03 | Monthly report 500 error if month has no requests | Major | P3 | 3.0 | 22.75 | Defer |
| 15 | H-15 | Bulk import fails over 1,000 rows (next sem feature) | Minor | P4 | 5.0 | 27.75 | Defer |

## Deferral Justifications (Known Issues)

* **H-13 (1.0h):** Deferred because the Round 2 showcase is demonstrated on a desktop browser and horizontal scrolling serves as a temporary workaround.
* **H-06 (1.5h):** Deferred due to time constraints after prioritizing critical security vulnerabilities; status colors remain functional for sighted showcase evaluators.
* **H-08 (2.0h):** Deferred because data displays properly inside the web interface, and administrators can import the UTF-8 CSV manually into Excel as a workaround.
* **H-03 (3.0h):** Deferred because the showcase database will contain active sample requests, and the report is only used by the office head at month-end.
* **H-15 (5.0h):** Deferred because bulk account import is scheduled for next semester and is out of scope for the Round 2 showcase.
