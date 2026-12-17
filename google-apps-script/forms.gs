/**
 * Google Apps Script for the website's forms sheet.
 * Receives submissions from the website and appends one row each, in a tab per form:
 *   - "CSR Leads"   ← the enquiry form on /get-involved/corporate
 *   - "Newsletter"  ← the email signup on the homepage
 *
 * Setup steps: docs/google-sheet-forms-setup.md in the website repo. In short:
 *  1. Create a Google Sheet. Extensions → Apps Script. Replace the editor contents with this file.
 *  2. Change SECRET below to a long random string.
 *  3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 *     Copy the Web app URL (it ends in /exec).
 *  4. On the website host set GOOGLE_SHEETS_WEBHOOK_URL (the /exec URL) and
 *     GOOGLE_SHEETS_WEBHOOK_SECRET (the same string as SECRET), then redeploy the site.
 *
 * After editing this script, use Deploy → Manage deployments → Edit → New version,
 * otherwise the live URL keeps running the old code.
 */

const SECRET = "CHANGE_ME_TO_A_LONG_RANDOM_STRING";

// One entry per website form: the tab it writes to, its columns, and which
// submitted field fills each column (after the timestamp).
const FORMS = {
  "csr-lead": {
    sheet: "CSR Leads",
    headers: ["Submitted at (IST)", "Name", "Company", "Designation", "Email", "Phone", "Interested in", "Indicative budget", "Message"],
    fields: ["name", "company", "designation", "email", "phone", "interest", "budget", "message"],
  },
  newsletter: {
    sheet: "Newsletter",
    headers: ["Subscribed at (IST)", "Email"],
    fields: ["email"],
    // Skip the row if this field's value is already in the tab.
    uniqueField: "email",
  },
};

function doPost(e) {
  // Two people submitting at once must not interleave rows or both pass the duplicate check.
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return json({ ok: false, error: "unauthorised" });

    const form = FORMS[data.form];
    if (!form) return json({ ok: false, error: "unknown form: " + data.form });

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(form.sheet) || book.insertSheet(form.sheet);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(form.headers);
      sheet.getRange(1, 1, 1, form.headers.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    if (form.uniqueField && sheet.getLastRow() > 1) {
      const column = form.fields.indexOf(form.uniqueField) + 2; // +1 for timestamp, +1 for 1-based
      const wanted = String(data[form.uniqueField] || "").toLowerCase();
      const existing = sheet.getRange(2, column, sheet.getLastRow() - 1, 1).getValues();
      const found = existing.some(function (row) {
        return String(row[0]).toLowerCase() === wanted;
      });
      if (found) return json({ ok: true, duplicate: true });
    }

    const when = Utilities.formatDate(new Date(data.submittedAt || Date.now()), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");
    const row = [when].concat(form.fields.map(function (field) { return safe(data[field]); }));
    sheet.appendRow(row);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Stop a submitted value from being run as a formula when someone opens the sheet.
function safe(value) {
  const text = value == null ? "" : String(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
