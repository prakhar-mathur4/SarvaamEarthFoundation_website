# Website forms → Google Sheet: setup

Two forms save to one Google Sheet, each in its own tab:

| Form | Where | Tab in the sheet |
|---|---|---|
| CSR enquiry | `/get-involved/corporate` | **CSR Leads** |
| Newsletter signup | homepage, "Stay in the loop" | **Newsletter** |

**Status: code is done, the sheet is not connected yet.** Until the steps below are
finished, both forms show a "not set up yet" message and nothing is saved.
One setup covers both forms.

Time needed: about 5 minutes. You need a Google account (the sheet will live in it)
and access to the Vercel project.

## How it works

```
CSR form    → POST /api/csr-lead   ┐
                                   ├→ Google Apps Script web app → new row in the form's tab
Newsletter  → POST /api/newsletter ┘
```

Both API routes run on Vercel as serverless functions and share one Apps Script URL.

The Apps Script URL and the secret stay on the server. Visitors never see them.

| File | Role |
|---|---|
| `src/app/get-involved/corporate/CSRLeadForm.tsx` | CSR form. Sends to `/api/csr-lead`, shows "Sending…" and errors. |
| `src/components/NewsletterInline.tsx` | Newsletter signup. Sends to `/api/newsletter`. |
| `src/app/api/csr-lead/route.ts`, `src/app/api/newsletter/route.ts` | Validate a submission and pass it on. |
| `src/lib/sheets.ts` | Shared code that talks to the Apps Script. |
| `google-apps-script/forms.gs` | Script to paste into the Google Sheet. Appends the row to the right tab. |
| `.env.example` | Names of the two environment variables. |

## Step 1 — Create the sheet and add the script

1. Go to <https://sheets.new> and name the sheet (for example "Sarvaam – Website forms").
2. Menu: **Extensions → Apps Script**. A code editor opens.
3. Delete whatever is in the editor and paste the full contents of
   `google-apps-script/forms.gs`.
4. Near the top, replace the value of `SECRET` with a long random string.
   To generate one, run this in a terminal:
   ```bash
   openssl rand -hex 32
   ```
   Keep this string; you need it again in Step 3.
5. Save (Cmd+S).

## Step 2 — Deploy the script as a web app

1. In the Apps Script editor: **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**. Google asks you to authorise the script: choose your account,
   then "Advanced" → "Go to … (unsafe)" → "Allow". This warning is normal for a
   script you wrote yourself.
5. Copy the **Web app URL**. It ends in `/exec`.

"Anyone" is required so the website can reach the script without a Google login.
The `SECRET` is what stops strangers from writing rows.

## Step 3 — Add the environment variables on Vercel

Vercel project → **Settings → Environment Variables**. Add both, for the
Production environment (and Preview if you want preview deployments to save too):

| Name | Value |
|---|---|
| `GOOGLE_SHEETS_WEBHOOK_URL` | The `/exec` URL from Step 2 |
| `GOOGLE_SHEETS_WEBHOOK_SECRET` | The same string you put in `SECRET` in Step 1 |

Then **redeploy** the site. Environment variables only apply to new deployments.

## Step 4 — Test

1. Open `/get-involved/corporate` on the live site and submit the form with test data.
   You should see "Thank you." on the page.
2. On the homepage, enter an email under "Stay in the loop" and press Subscribe.
   You should see "Thank you — you're on the list."
3. Open the Google Sheet. Tabs named **CSR Leads** and **Newsletter** appear, each with
   a header row and your test entry. A tab and its headers are created automatically
   on that form's first submission.

**CSR Leads** columns: Submitted at (IST), Name, Company, Designation, Email, Phone,
Interested in, Indicative budget, Message.

**Newsletter** columns: Subscribed at (IST), Email. An email that is already in the
tab is not added again; the visitor still sees the thank-you message.

## Testing locally (optional)

Create a file named `.env.local` in the project root (it is git-ignored):

```
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
GOOGLE_SHEETS_WEBHOOK_SECRET=your-secret
```

Run `npm run dev` and submit either form at <http://localhost:3000>.

## If something goes wrong

| What you see on the form | Likely cause | Fix |
|---|---|---|
| "The form is not set up yet…" / "Signup is not set up yet…" | `GOOGLE_SHEETS_WEBHOOK_URL` is missing on Vercel, or the site was not redeployed after adding it | Add the variable, redeploy |
| "We could not save your enquiry / email…" | Secret on Vercel does not match `SECRET` in the script | Make them identical, redeploy |
| "We could not save your enquiry / email…" | Web app access is not set to "Anyone", or the URL is not the `/exec` one | Redo Step 2 |
| Thank-you message but no row | You are looking at a different sheet or tab, or (newsletter) the email was already in the list | Check the "CSR Leads" / "Newsletter" tab of the sheet the script belongs to |
| "We could not save…" on the newsletter only | The script in the sheet is an older copy without the newsletter form | Paste the current `forms.gs` and publish a new version (see below) |

The exact reason is written to the function logs: Vercel project → **Logs**,
search for `csr-lead` or `newsletter`.

**After changing the script**, the live URL keeps running the old code until you
publish a new version: **Deploy → Manage deployments → Edit (pencil) → Version: New
version → Deploy**. The URL stays the same.

## Good to know

- CSR form: required fields are name, company and email. Each field is capped at 2,000 characters.
- Newsletter: emails are stored in lower case and de-duplicated. This only collects
  addresses; sending the newsletter needs a separate mailing tool.
- A hidden anti-spam field drops most bot submissions.
- Values that start with `=`, `+`, `-` or `@` are stored as plain text so they cannot
  run as spreadsheet formulas.
- The sheet holds personal data (names, emails, phone numbers). Share it only with the
  people who need it.
- The contact form and donation form are **not** connected to anything yet. They
  still only show a success message.
- To add another form later: add an entry to `FORMS` in `forms.gs`, add its name to
  `SheetForm` in `src/lib/sheets.ts`, and create an API route like the two above.
