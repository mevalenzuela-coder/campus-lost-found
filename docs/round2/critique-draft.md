Finding    R2-01  SQL Injection Attempt on Login

Steps      1. Opened the login page.
           2. Entered ' OR 1=1 -- in the Email Address field.
           3. Entered any password.
           4. Clicked Log In.

Result     The login request was not submitted. The browser displayed the validation message:
           "Please include an '@' in the email address."
           The input was rejected before reaching the server.

Violates   None observed. The system uses client-side email validation to prevent invalid email input.

Severity   Informational / None

Recommend  Continue implementing server-side validation and parameterized SQL queries, since client-side validation alone is not sufficient to prevent SQL injection.

Finding    R2-02  Cross-Site Scripting (XSS) Input Test

Steps      1. Opened the Report Lost Item form.
           2. Entered <script>alert('XSS')</script> in the Item Name field.
           3. Filled in the required fields.
           4. Attempted to submit the report.

Result     The system accepted the input in the text field during data entry. No JavaScript execution was observed at this stage of testing.

Violates   No confirmed violation observed.

Severity   Informational

Recommend  Ensure all user input is validated and HTML-escaped before storing and displaying it to prevent Cross-Site Scripting (XSS) attacks.

Finding    R2-03  CSRF Protection Verification

Steps      1. Opened a form that submits data.
           2. Checked whether the form included CSRF protection.
           3. Attempted to submit the form normally.

Result     No evidence was found that the CSRF protection could be bypassed during testing. The form submitted normally through the application's interface.

Violates   No confirmed violation observed.

Severity   Informational

Recommend  Continue validating CSRF tokens on all state-changing POST requests to protect against Cross-Site Request Forgery attacks.

Finding    R2-04 Input Validation Test

Steps      1. Opened the Report Lost Item form.
           2. Entered an excessively long value in the Item Name field.
           3. Left the required Date Lost or Found field blank.
           4. Attempted to submit the form.

Result     The form was not submitted. The browser displayed the message
           "Please fill in this field." indicating that required field
           validation prevented submission.

Violates   No confirmed violation observed.

Severity   Informational

Recommend  Continue implementing both client-side and server-side validation
           for required fields and input length to ensure data integrity and
           prevent invalid submissions.