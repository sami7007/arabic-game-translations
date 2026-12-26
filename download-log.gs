/**
 * تسجيل تحميلات الموقع في هذا الجدول. خطوات التركيب في README، القسم 7.
 * السطر التالي يحصر إذن السكربت في هذا الجدول وحده.
 * @OnlyCurrentDoc
 */
const ZONE = "Asia/Riyadh";
const HEADERS = ["التاريخ", "اليوم", "الوقت", "الملف", "الموقع على الخريطة", "الدقة (متر)"];
const DAYS = ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"];

function doPost(e) {
  const p = (e && e.parameter) || {};
  const lat = parseFloat(p.lat), lng = parseFloat(p.lng);

  // رابط الاستقبال عام، فلا نقبل إلا قيماً بالشكل المتوقّع
  const valid = /^[A-Za-z0-9][\w.-]{0,80}$/.test(p.file || "") && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  if (valid) {
    const now = new Date();
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      Utilities.formatDate(now, ZONE, "yyyy-MM-dd"),
      DAYS[Number(Utilities.formatDate(now, ZONE, "u")) - 1],
      Utilities.formatDate(now, ZONE, "HH:mm"),
      p.file,
      "https://www.google.com/maps?q=" + lat + "," + lng,
      Math.round(Number(p.accuracy)) || "",
    ]);
  }
  return ContentService.createTextOutput("ok");
}
