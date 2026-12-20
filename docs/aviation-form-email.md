# Aviation Google Form: getting responses by email

The Aviation card's "Enquire now" button opens this Google Form in a new tab
(`AVIATION_FORM_URL` in `src/lib/enquiry.js`):

- Title: "ENQUIRY FORM : GMRAA KOCHI (CODE : JIS)", GMR Aero Academy
- Short link: https://forms.gle/suQKBkLzrcocuRkb9

The website only links to the form. Where responses are emailed is set
**inside Google Forms**, and only someone who can **edit** the form can set
it. If the form belongs to GMR Aero Academy, ask them to add the JIS Google
account as an editor first (form > ⋮ > Add collaborators), or to do one of the
steps below for you.

## Option 1: Google's built-in alert (2 minutes, no code)

1. Open the form in edit mode > **Responses** tab > ⋮ > **Get email
   notifications for new responses**.
2. The alert goes to the Google account that turned it on. It says a response
   came in and links to it; it does **not** include the answers.

To keep every answer in a spreadsheet as well: Responses tab > **Link to
Sheets**.

## Option 2: full answers to any email address (Apps Script)

Sends an email with every answer to the address(es) you choose, for each new
response.

1. Open the form in edit mode > ⋮ > **Script editor** (Apps Script).
2. Replace the contents of `Code.gs` with the script below and set `NOTIFY_TO`.
3. Click **Save**, choose `setupTrigger` in the toolbar, click **Run**, and
   allow access when Google asks. Run it **once** only; running it again adds
   a second trigger and you get duplicate emails.
4. Submit one test response yourself and check the inbox. Delete the test
   response afterwards (Responses tab).

```js
// Emails every answer of each new response. Runs from an installable trigger.
const NOTIFY_TO = "info@jisconsultancy.com"; // more than one: "a@x.com,b@y.com"
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function onFormSubmitNotify(e) {
  const answers = e.response.getItemResponses().map((item) => ({
    question: item.getItem().getTitle().trim(),
    answer: String(item.getResponse()).trim(),
  }));
  const find = (word) => (answers.find((a) => a.question.toUpperCase().includes(word)) || {}).answer || "";

  const name = find("NAME OF STUDENT") || "Unknown";
  const email = find("EMAIL");
  const body = [
    "New aviation enquiry (GMRAA Kochi, code JIS)",
    "Submitted: " + e.response.getTimestamp(),
    "",
    ...answers.map((a) => a.question + ": " + a.answer),
  ].join("\n");

  const message = { to: NOTIFY_TO, subject: "New aviation enquiry - " + name, body: body };
  if (EMAIL_PATTERN.test(email)) message.replyTo = email; // "Reply" goes to the student
  MailApp.sendEmail(message);
}

// Run once to connect onFormSubmitNotify to this form.
function setupTrigger() {
  ScriptApp.newTrigger("onFormSubmitNotify").forForm(FormApp.getActiveForm()).onFormSubmit().create();
}
```

The email is sent from the Google account that ran `setupTrigger`, which has
a quota of about 100 emails a day on a free Gmail account.

## Visitors must sign in to Google

The form currently says "To fill out this form, you must be signed in".
Students without a Google account, or who don't want to sign in, cannot
submit it. This is usually caused by **Settings > Responses > Limit to 1
response** (or a domain restriction). Turning that off lets anyone respond
without signing in.
