
# Campus Lost and Found System
## Manual Testing – Test Cases

**Project:** Campus Lost and Found System  
**Testing Type:** Manual Testing  
**Environment:** Localhost (Node.js, Express.js, MySQL)  
**Tester:** Project Team  
**Date:** December 2026

---

## Requirements Traceability List

| Req. | Requirement (short) | Priority | Test cases |
| :--- | :--- | :--- | :--- |
| FR-1 | Create lost/found item report | Must | TC-01, TC-18 |
| FR-2 | View item details | Must | TC-11 |
| FR-3 | View and search item reports | Must | TC-07, TC-09, TC-10 |
| FR-4 | Admin approves reports and users claim found items | Must | TC-05, TC-08 |
| NFR-2 | Security, authentication, and authorization | Must | TC-04, TC-06, TC-12, TC-13, TC-14, TC-15, TC-16, TC-17 |
| NFR-3 | Usability and display of listings | Must | TC-07 |
| NFR-4 | Status tracking and workflow updates | Must | TC-05, TC-08 |
| NFR-5 | Data completeness on item views | Must | TC-07, TC-11 |
| IR-1 | Input validation on forms | Must | TC-14, TC-16 |
| IR-2 | Accessibility and keyboard navigation | Must | TC-19 |

## Test Case Summary

| Test Case ID | Category | Title | Result |
|---|---|---|---|
| TC-01 | Functional | Create Lost Item Report | Pass |
| TC-04 | Security | Prevent Editing Another User's Report | Pass |
| TC-05 | Functional | Admin Approval of Report | Pass |
| TC-06 | Security | Restrict Admin Page Access | Pass |
| TC-07 | Functional | View All Item Reports | Pass |
| TC-08 | Functional | Claim Approved Found Item | Pass |
| TC-09 | Functional | Search for Existing Item | Pass |
| TC-10 | Negative | Search for Non-Existing Item | Pass |
| TC-11 | Functional | View Item Details | Pass |
| TC-12 | Functional | Logout | Pass |
| TC-13 | Security | Prevent Access After Logout | Pass |
| TC-14 | Negative | Login with Empty Fields | Pass |
| TC-15 | Negative | Login with Incorrect Password | Pass |
| TC-16 | Negative | Register with Empty Fields | Pass |
| TC-17 | Negative | Register with Existing Email | Pass |
| TC-18 | Boundary | Item Name Maximum Character Limit | Pass |
| TC-19 | Accessibility | Keyboard-Only Navigation | Pass |

---

## Detailed Test Cases

### TC-01 – Create Lost Item Report

| Field | Details |
|---|---|
| **Category** | Functional |
| **Precondition** | User is logged in with a User account. |
| **Test Data** | Item Name: Black Wireless Earbuds; Type: Lost; Category: Electronics; Description: Black wireless earbuds misplaced during laboratory class.; Location: CCS Computer Laboratory; Date: December 14, 2026. |
| **Steps** | 1. Open the Report page. 2. Enter the test data above. 3. Submit the report. |
| **Expected Result** | The system saves the lost item report and displays it with Pending status. |
| **Requirement** | FR-1 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The report was successfully created and displayed with Pending status. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-01-create-report.png` |


### TC-04 – Prevent Editing Another User's Report

| Field | Details |
|---|---|
| **Category** | Security |
| **Precondition** | User Mel Valenz is logged in. Report ID 7 belongs to another user and has Pending status. |
| **Test Data** | Report ID: 7; URL: `/items/7/edit` |
| **Steps** | 1. Log in using a different user's account. 2. Open `/items/7/edit`. |
| **Expected Result** | The system prevents the user from editing another user's report and displays an appropriate error response. |
| **Requirement** | NFR-2 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system displayed an error message stating that the item was not found, not owned by the user, or no longer pending. HTTP 404 was returned. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-04-cross-account.png` |


### TC-05 – Admin Approval of Report

| Field | Details |
|---|---|
| **Category** | Functional |
| **Precondition** | An Admin account is logged in. Report ID 7 exists and has Pending status. |
| **Test Data** | Report ID: 7; Action: Approve |
| **Steps** | 1. Open the Admin page. 2. Locate Report ID 7. 3. Click the Approve button. |
| **Expected Result** | The system changes the report status from Pending to Approved. |
| **Requirement** | FR-4, NFR-4 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The report was successfully approved and its status changed to Approved. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-05-admin-approval.png` |


### TC-06 – Restrict Admin Page Access

| Field | Details |
|---|---|
| **Category** | Security |
| **Precondition** | A regular User account is logged in. |
| **Test Data** | URL: `/admin`; Account Role: User |
| **Steps** | 1. Log in using a regular User account. 2. Open the `/admin` page. |
| **Expected Result** | The system denies access to the Admin page and displays an access-denied message. |
| **Requirement** | NFR-2 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system displayed "Access denied. Admins only." |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-06-non-admin-access.png` |


### TC-07 – View All Item Reports

| Field | Details |
|---|---|
| **Category** | Functional |
| **Precondition** | A User account is logged in. At least one item report exists in the system. |
| **Test Data** | Page: `/items`; Existing item reports |
| **Steps** | 1. Log in using a User account. 2. Open the Browse Items page. 3. Review the displayed item reports. |
| **Expected Result** | The system displays the available item reports with their relevant details. |
| **Requirement** | FR-3, NFR-3, NFR-5 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system successfully displayed the available item reports. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-07-view-all-reports.png` |


### TC-08 – Claim Approved Found Item

| Field | Details |
|---|---|
| **Category** | Functional |
| **Precondition** | A User account is logged in. An approved Found item exists in the system. |
| **Test Data** | Item: Charger; Report ID: 4; Proof: The charger has a small blue mark near the USB-C port. |
| **Steps** | 1. Open the Browse Items page. 2. Find the approved Charger listing. 3. Click Claim. 4. Enter the proof of ownership. 5. Submit the claim. |
| **Expected Result** | The system accepts the claim request and displays it in My Claims with Pending status. |
| **Requirement** | FR-4, NFR-4 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The claim was successfully submitted and appeared in My Claims with Pending status. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-08-claim-approved-item.png` |


### TC-09 – Search for Existing Item

| Field | Details |
|---|---|
| **Category** | Functional |
| **Precondition** | A User account is logged in. An item named Charger exists in the system. |
| **Test Data** | Search keyword: `Charger` |
| **Steps** | 1. Open the Browse Items page. 2. Enter `Charger` in the search field. 3. Perform the search. |
| **Expected Result** | The system displays the matching Charger item report. |
| **Requirement** | FR-3 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system successfully displayed the matching Charger report. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-09-search-item.png` |


### TC-10 – Search for Non-Existing Item

| Field | Details |
|---|---|
| **Category** | Negative |
| **Precondition** | A User account is logged in. The system is accessible. |
| **Test Data** | Search keyword: `ZZZ-NOMATCH-12345` |
| **Steps** | 1. Open the Browse Items page. 2. Enter `ZZZ-NOMATCH-12345` in the search field. 3. Perform the search. |
| **Expected Result** | The system displays a message indicating that no matching item reports were found. |
| **Requirement** | FR-3 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system displayed "No matching item reports found." |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-10-search-no-match.png` |


### TC-11 – View Item Details

| Field | Details |
|---|---|
| **Category** | Functional |
| **Precondition** | A User account is logged in. An approved Found item exists. |
| **Test Data** | Item Name: Charger; Report ID: 4 |
| **Steps** | 1. Open the Browse Items page. 2. Locate the Charger listing. 3. Open its details page. |
| **Expected Result** | The system displays the correct item name, type, description, category, location, date, and status. |
| **Requirement** | FR-2, NFR-5 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system displayed the Charger item's details correctly. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-11-view-item-details.png` |


### TC-12 – Logout

| Field | Details |
|---|---|
| **Category** | Functional |
| **Precondition** | A User account is currently logged in. |
| **Test Data** | Action: Logout |
| **Steps** | 1. Open the user dashboard. 2. Click the Logout button. |
| **Expected Result** | The system ends the user's session and redirects the user to the Login page. |
| **Requirement** | NFR-2 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system successfully logged out the user and redirected to the Login page. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-12-logout.png` |


### TC-13 – Prevent Access After Logout

| Field | Details |
|---|---|
| **Category** | Security |
| **Precondition** | The user has logged out successfully. |
| **Test Data** | Protected URL: `/dashboard` |
| **Steps** | 1. Log out from the system. 2. Manually enter `/dashboard` in the browser address bar. 3. Press Enter. |
| **Expected Result** | The system prevents access to the protected page and redirects the user to the Login page. |
| **Requirement** | NFR-2 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system redirected the logged-out user to the Login page. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-13-protected-page-after-logout.png` |


### TC-14 – Login with Empty Fields

| Field | Details |
|---|---|
| **Category** | Negative |
| **Precondition** | The user is logged out and the Login page is accessible. |
| **Test Data** | Email: Empty; Password: Empty |
| **Steps** | 1. Open the Login page. 2. Leave the Email and Password fields empty. 3. Click the Login button. |
| **Expected Result** | The system prevents submission and displays browser validation indicating that the required fields must be completed. |
| **Requirement** | NFR-2, IR-1 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The browser displayed "Please fill out this field." and prevented form submission. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-14-empty-login-fields.png` |


### TC-15 – Login with Incorrect Password

| Field | Details |
|---|---|
| **Category** | Negative |
| **Precondition** | The user is logged out. A registered test account exists. |
| **Test Data** | Email: Registered test account email; Password: `WrongPass123!` |
| **Steps** | 1. Open the Login page. 2. Enter the registered test account email. 3. Enter the incorrect password. 4. Click Login. |
| **Expected Result** | The system rejects the login attempt and displays an invalid email or password message. |
| **Requirement** | NFR-2 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system displayed "Invalid email or password." and did not allow login. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-15-incorrect-password.png` |


### TC-16 – Register with Empty Fields

| Field | Details |
|---|---|
| **Category** | Negative |
| **Precondition** | The user is logged out and the Registration page is accessible. |
| **Test Data** | Name: Empty; Email: Empty; Password: Empty |
| **Steps** | 1. Open the Registration page. 2. Leave all required fields empty. 3. Click the Register button. |
| **Expected Result** | The system prevents submission and displays browser validation indicating that the required fields must be completed. |
| **Requirement** | IR-1, NFR-2 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The browser displayed "Please fill out this field." and prevented form submission. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-16-empty-registration-fields.png` |


### TC-17 – Register with Existing Email

| Field | Details |
|---|---|
| **Category** | Negative |
| **Precondition** | The user is logged out. An account with the test email already exists. |
| **Test Data** | Email: Existing test account email; Password: `TestPass123!` |
| **Steps** | 1. Open the Registration page. 2. Enter the existing email address. 3. Enter the password. 4. Submit the registration form. |
| **Expected Result** | The system rejects the registration and displays a message indicating that the email is already registered. |
| **Requirement** | NFR-2 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The system displayed "This email is already registered." |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-17-existing-email.png` |


### TC-18 – Item Name Maximum Character Limit

| Field | Details |
|---|---|
| **Category** | Boundary |
| **Precondition** | A User account is logged in and the Report Item page is accessible. |
| **Test Data** | Item Name: 150 characters of the letter A, followed by one additional A. |
| **Steps** | 1. Open the Report Item page. 2. Enter 150 characters in the Item Name field. 3. Attempt to enter a 151st character. |
| **Expected Result** | The Item Name field accepts up to 150 characters and prevents additional characters. |
| **Requirement** | FR-1 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The field accepted 150 characters and prevented the 151st character. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-18-item-name-boundary.png` |


### TC-19 – Keyboard-Only Navigation

| Field | Details |
|---|---|
| **Category** | Accessibility |
| **Precondition** | The user is logged out and the Login page is accessible. |
| **Test Data** | Keyboard: Tab key |
| **Steps** | 1. Open the Login page. 2. Press Tab to navigate through the form fields. 3. Continue pressing Tab until the Login button is reached. |
| **Expected Result** | The Email field, Password field, and Login button can be accessed using the Tab key without using a mouse. |
| **Requirement** | IR-2 |
<<<<<<< HEAD
| **AI** | N/A |
=======
>>>>>>> 7b73c28fa90387521735949eff8a3bcc313792c6
| **Actual Result** | The user successfully navigated through the Email field, Password field, and Login button using the Tab key. |
| **Result** | Pass |
| **Evidence** | `docs/evidence/TC-19-keyboard-navigation.png` |

