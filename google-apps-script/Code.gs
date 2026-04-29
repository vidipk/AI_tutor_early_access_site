const SHEET_NAME = 'Waitlist';
const NOTIFY_EMAIL = ''; // Optional: set your email if you want notifications.

function doPost(e) {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Submitted At',
        'Full Name',
        'Email',
        'Exam Timeline',
        'Target Band',
        'Phone',
        'Source',
      ]);
    }

    const body = JSON.parse(e.postData.contents || '{}');

    sheet.appendRow([
      body.submittedAt || new Date().toISOString(),
      body.fullName || '',
      body.email || '',
      body.examTimeline || '',
      body.targetBand || '',
      body.phone || '',
      body.source || 'Skillentia AI Tutor landing page',
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: 'New Skillentia AI Tutor waitlist signup',
        htmlBody:
          '<p>A new waitlist lead was added.</p>' +
          '<p><strong>Name:</strong> ' + (body.fullName || '') + '</p>' +
          '<p><strong>Email:</strong> ' + (body.email || '') + '</p>' +
          '<p><strong>Exam timeline:</strong> ' + (body.examTimeline || '') + '</p>' +
          '<p><strong>Target band:</strong> ' + (body.targetBand || '') + '</p>' +
          '<p><strong>Phone:</strong> ' + (body.phone || '') + '</p>',
      });
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, message: 'Saved to Google Sheets.' }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, message: error.message || 'Apps Script failure.' }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
