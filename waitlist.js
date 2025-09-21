// waitlist.js
// Helper for Google Sheets integration
const { google } = require('googleapis');

async function addToWaitlist({ name, email, role, serviceAccount, sheetId }) {
    const auth = new google.auth.GoogleAuth({
        credentials: JSON.parse(serviceAccount),
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    const sheets = google.sheets({ version: 'v4', auth });
    const timestamp = new Date().toISOString();
    const row = [timestamp, name, email, role];
    await sheets.spreadsheets.values.append({
        spreadsheetId: sheetId,
        range: 'Sheet1',
        valueInputOption: 'RAW',
        requestBody: { values: [row] },
    });
}

module.exports = { addToWaitlist };
