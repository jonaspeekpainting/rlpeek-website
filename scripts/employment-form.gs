/**
 * Bound Apps Script for the RL Peek employment spreadsheet.
 * Runs as jonas@rlpeekpainting.com. Maps website form fields onto the
 * existing hiring-dashboard columns, then emails Jonas + info@.
 *
 * After editing: Deploy → Manage deployments → pencil → New version.
 *
 * WEBHOOK_SECRET must match Amplify EMPLOYMENT_WEBHOOK_SECRET.
 * Keep the live value only in the Apps Script editor — this GitHub repo is public.
 */
const WEBHOOK_SECRET = "PASTE_WEBHOOK_SECRET_HERE";
const TO_EMAILS = "jonas@rlpeekpainting.com, info@rlpeekpainting.com";

/** Sheet header (row 1) → form value. Unlisted columns stay blank. */
function valuesForHeaders_(headers, data) {
  const fullName = (String(data.firstName || "") + " " + String(data.lastName || "")).trim();
  const byHeader = {
    "date applied": data.submittedAt || "",
    "first name": data.firstName || "",
    "last name": data.lastName || "",
    "name": fullName,
    "full name": fullName,
    "phone": data.phone || "",
    "phone number": data.phone || "",
    "email": data.email || "",
    "preferred language": data.language || "",
    "language": data.language || "",
    "source / referred by": "Website employment form",
    "source": "Website employment form",
    "stage": "Applied",
    "work authorized": data.authorizedToWork || "",
    "authorized to work": data.authorizedToWork || "",
    "reliable transportation": data.hasTransportation || "",
    "transportation": data.hasTransportation || "",
    "has transportation": data.hasTransportation || "",
    "references": data.references || data.hasReferences || "",
    "applicant comments": data.comments || "",
    "comments": data.comments || "",
    "notes": data.comments || "",
  };
  return headers.map(function (header) {
    const key = String(header || "").trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(byHeader, key) ? byHeader[key] : "";
  });
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== WEBHOOK_SECRET) {
      return json_({ ok: false, error: "unauthorized" });
    }
    if (data.website) {
      return json_({ ok: true });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const lastCol = Math.max(sheet.getLastColumn(), 1);
    const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    sheet.appendRow(valuesForHeaders_(headers, data));

    const name = (String(data.firstName || "") + " " + String(data.lastName || "")).trim();
    MailApp.sendEmail({
      to: TO_EMAILS,
      subject: "Employment Form Submission – " + name,
      htmlBody: emailHtml_(data, name),
    });

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function emailHtml_(data, name) {
  function cell(label, value) {
    const v = String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return (
      "<tr><td style='padding:8px 12px;border:1px solid #ddd;'><strong>" +
      label +
      "</strong></td><td style='padding:8px 12px;border:1px solid #ddd;'>" +
      v +
      "</td></tr>"
    );
  }
  return (
    "<html><body style='font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;'>" +
    "<h2 style='color:#1e3a5f;'>Employment form submission</h2>" +
    "<table style='border-collapse:collapse;width:100%;'>" +
    cell("Language", data.language) +
    cell("First name", data.firstName) +
    cell("Last name", data.lastName) +
    cell("Email", data.email) +
    cell("Phone", data.phone) +
    cell("Authorized to work in the US?", data.authorizedToWork) +
    cell("Has transportation?", data.hasTransportation) +
    cell("References we can contact?", data.hasReferences) +
    (data.references ? cell("My References", data.references) : "") +
    (data.comments ? cell("Comments", data.comments) : "") +
    "</table></body></html>"
  );
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
