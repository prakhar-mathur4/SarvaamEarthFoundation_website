// Sends one form submission to the team's Google Sheet.
//
// The sheet is written through a Google Apps Script web app (google-apps-script/forms.gs).
// Its URL and shared secret live in env vars so they never reach the browser:
//   GOOGLE_SHEETS_WEBHOOK_URL     – the Apps Script "/exec" deployment URL
//   GOOGLE_SHEETS_WEBHOOK_SECRET  – must match SECRET in the script
// Setup steps: docs/google-sheet-forms-setup.md

/** Which tab of the sheet the row goes to. Must match FORMS in forms.gs. */
export type SheetForm = "csr-lead" | "newsletter";

export type SheetResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function appendToSheet(form: SheetForm, fields: Record<string, string>): Promise<SheetResult> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) {
    console.error(`${form}: GOOGLE_SHEETS_WEBHOOK_URL is not set`);
    return { ok: false, reason: "not-configured" };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...fields,
        form,
        secret: process.env.GOOGLE_SHEETS_WEBHOOK_SECRET ?? "",
        submittedAt: new Date().toISOString(),
      }),
      // Apps Script answers with a redirect to the script output; follow it.
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });

    // Apps Script returns HTTP 200 even for script-level failures, so check the JSON body too.
    const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !result?.ok) {
      console.error(`${form}: sheet rejected the row`, res.status, result?.error);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (error) {
    console.error(`${form}: could not reach the sheet`, error);
    return { ok: false, reason: "failed" };
  }
}
