// Devamsızlık Asistanı: yedek yol (Google Apps Script)
// Bazı mobil hatlar workers.dev adresini açmıyor. Site o zaman soruyu buraya gönderir,
// burası da Cloudflare'deki asıl sunucuya (worker.js) iletip cevabı geri verir.

const SUNUCU = "https://devamsizlik-asistani.furkanyasir68.workers.dev";

function doPost(istek) {
  const yanit = UrlFetchApp.fetch(SUNUCU, {
    method: "post",
    contentType: "application/json",
    headers: { Origin: "https://furkanyasirk.github.io" },
    payload: istek.postData.contents,
    muteHttpExceptions: true, // Hata olursa açıklaması siteye ulaşsın
  });
  return ContentService.createTextOutput(yanit.getContentText())
    .setMimeType(ContentService.MimeType.JSON);
}

// Google'ın izin ekranını açmak ve bağlantıyı denemek için editörde bir kez çalıştırılır.
function dene() {
  const soru = JSON.stringify({ soru: "Merhaba", dersler: "Ders listesi boş.", sohbet: [] });
  console.log(doPost({ postData: { contents: soru } }).getContent());
}
