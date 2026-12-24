const SHEET_ID = "1nUJH2zScVGwQuahph2mMcUiVfw56Y0vvLyfr9a1GuzM";

function doGet(e) {
  return ContentService.createTextOutput("Apps Script Web App is live!");
}

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheets()[0];

    // Automatically create header row if row 1 is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Name",
        "Contact No",
        "Email ID",
        "Source",
        "Page URL",
      ]);
    }

    let params = (e && e.parameter) ? e.parameter : {};

    // Fallback to JSON body if e.parameter is empty
    if ((!params || Object.keys(params).length === 0) && e && e.postData && e.postData.contents) {
      try {
        params = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        params = {};
      }
    }

    const timestamp = params.timestamp || new Date().toISOString();
    const name = params.name || "";
    const contactNo = params.contact_no || "";
    const email = params.email || "";
    const source = params.source || "Direct";
    const pageUrl = params.page_url || "";

    sheet.appendRow([
      timestamp,
      name,
      contactNo,
      email,
      source,
      pageUrl,
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
