/**
 * تسجيل تحميلات الموقع في هذا الجدول. خطوات التركيب في README، القسم 7.
 * السطر التالي يحصر إذن السكربت في هذا الجدول وحده.
 * @OnlyCurrentDoc
 */
const ZONE = "Asia/Riyadh";
const HEADERS = ["التاريخ", "اليوم", "الوقت", "الاسم", "الملف", "المدينة التقريبية", "الدولة"];
const DAYS = ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // رابط الاستقبال عام، فلا نقبل إلا قيماً بالشكل المتوقّع
  if (/^[A-Za-z0-9][\w.-]{0,80}$/.test(p.file || "")) {
    const now = new Date();
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.appendRow([
      Utilities.formatDate(now, ZONE, "yyyy-MM-dd"),
      DAYS[Number(Utilities.formatDate(now, ZONE, "u")) - 1],
      Utilities.formatDate(now, ZONE, "HH:mm"),
      personName(p.name),
      p.file,
      placeName(p.city),
      placeName(p.country),
    ]);
  }
  return ContentService.createTextOutput("ok");
}

// أسماء الأماكن حروف ومسافات فقط، فلا تدخل معادلات إلى الجدول
function placeName(text) {
  return /^\p{L}[\p{L}\p{M} .,'’()-]{0,60}$/u.test(text || "") ? text : "غير معروفة";
}

// الاسم: حروف وأرقام ورموز بسيطة، ويبدأ بحرف أو رقم
function personName(text) {
  const clean = (text || "").replace(/[^\p{L}\p{M}\p{N} ._'’-]/gu, "").replace(/^[^\p{L}\p{N}]+/u, "").trim();
  return clean.slice(0, 40) || "بدون اسم";
}
