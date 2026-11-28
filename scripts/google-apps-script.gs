// Paste this into Extensions -> Apps Script in your Google Sheet,
// then Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Bookings");
  if (!sheet) {
    sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Bookings");
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Name",
      "Company",
      "Phone or Email",
      "Preferred Date",
      "Preferred Time",
      "Primary Focus",
      "Source URL",
    ]);
  }

  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name || "",
    data.company || "",
    data.contact || "",
    data.preferredDay || "",
    data.slot || "",
    data.focus || "",
    data.sourceUrl || "",
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON
  );
}
