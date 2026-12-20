# Enquiry backend (Google Apps Script)

The contact form posts to the Apps Script web app in `src/lib/enquiry.js`
(`GOOGLE_SCRIPT_URL`). The script's source is kept in `script.txt` at the
repository root; it is deployed separately from the website (instructions at
the top of that file).

The web app URL is public by design: anyone can call it, with or without the
website, so the script repeats every check the browser makes.

## What the website sends

A URL-encoded `POST` with these fields (all strings):

| Field     | Browser check                          |
| --------- | -------------------------------------- |
| `name`    | required, at most 100 characters       |
| `email`   | required, valid format, at most 254    |
| `phone`   | required, at least 10 digits, at most 16 |
| `subject` | required, at most 150                  |
| `message` | required, at most 3000                 |
| `website` | hidden honeypot: must be empty         |
| `source`  | always `"JIS Website"`                 |

The website expects a JSON reply: `{"ok": true}` on success, or
`{"ok": false, "message": "..."}`. Anything else is shown to the visitor as a
failure.

## Protections in `script.txt`

- Honeypot: a filled `website` field gets `{"ok": true}` and nothing is saved.
- Server-side checks: required fields, email format and phone digits are
  validated; every value is stripped of control characters and cut to its
  maximum length.
- Values that Google Sheets would read as formulas are neutralised before saving.
- Rate limits with `CacheService`: per email address and in total per hour
  (Apps Script cannot see IP addresses).
- `LockService` around the sheet write, so simultaneous submissions don't collide.
- Values are HTML-escaped in the notification email.

These only apply if the deployed script matches `script.txt`. After editing
it, update the *existing* deployment with a new version, so the URL in
`src/lib/enquiry.js` keeps working.

`script.txt` still contains code for the removed aviation enquiry form (extra
columns, an aviation email subject, and `testAviationEnquiry`). It is unused
and harmless; it can be removed the next time the script is redeployed.

If spam gets through anyway, add a CAPTCHA such as Cloudflare Turnstile or
Google reCAPTCHA. That needs a widget on the form, a server-side token check in
the script with the secret kept in Script Properties, and a mention in the
privacy policy.
