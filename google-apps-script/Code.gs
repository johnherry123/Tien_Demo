/**
 * Google Apps Script — Lưu & đồng bộ Lời Chúc & Xác Nhận Tham Dự (Thiệp Cưới Minh Tiến & Lan Hương)
 * Dán toàn bộ code này vào Tiện ích mở rộng > Apps Script trên Google Sheet của bạn.
 */

var SHEET_NAME = 'LoiChuc';
var HEADERS = ['ID', 'Thời gian gửi', 'Tên khách', 'Tham dự', 'Số khách', 'Lời chúc'];

function getOrInitSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function readAllWishes(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];

  var rows = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
  var wishes = [];

  for (var i = rows.length - 1; i >= 0; i--) {
    var row = rows[i];
    var name = String(row[2] || '').trim();
    var message = String(row[5] || '').trim();
    if (!name || !message) continue;

    wishes.push({
      id: String(row[0] || 'sheet-' + i),
      timestamp: String(row[1] || ''),
      name: name,
      attendance: String(row[3]) === 'unable' ? 'unable' : 'attending',
      guestsCount: Number(row[4]) || 0,
      message: message,
    });
  }
  return wishes;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  try {
    var sheet = getOrInitSheet();
    var wishes = readAllWishes(sheet);
    return jsonResponse({ status: 'ok', wishes: wishes });
  } catch (err) {
    return jsonResponse({ status: 'error', message: String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var name = String(body.name || '').trim().slice(0, 120);
    var message = String(body.message || '').trim().slice(0, 1000);
    var attendance = body.attendance === 'unable' ? 'unable' : 'attending';
    var guestsCount =
      attendance === 'attending' ? Math.max(1, Math.min(20, Number(body.guestsCount) || 1)) : 0;

    if (!name || !message) {
      return jsonResponse({ status: 'error', message: 'Missing name or message' });
    }

    var id = String(body.id || 'wish-' + Date.now());
    var timestamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm');

    var sheet = getOrInitSheet();
    sheet.appendRow([id, timestamp, name, attendance, guestsCount, message]);

    var wish = {
      id: id,
      timestamp: timestamp,
      name: name,
      attendance: attendance,
      guestsCount: guestsCount,
      message: message,
    };

    return jsonResponse({
      status: 'ok',
      wish: wish,
      wishes: readAllWishes(sheet),
    });
  } catch (err) {
    return jsonResponse({ status: 'error', message: String(err) });
  } finally {
    lock.releaseLock();
  }
}
