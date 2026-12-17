// Açık / koyu tema
// Bu dosya <head> içinde, sayfa çizilmeden önce yüklenir.
// Böylece koyu tema seçen biri sayfa açılırken bir an beyaz ekran görmez.

const TEMA_ANAHTARI = "devamsizlik-tema";

// Kayıtlı seçim varsa onu kullan. Yoksa bilgisayarın / telefonun kendi ayarına bak.
let tema = localStorage.getItem(TEMA_ANAHTARI);
if (tema === null) {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    tema = "koyu";
  } else {
    tema = "acik";
  }
}
// <html data-tema="koyu"> yazılınca style.css'teki koyu renkler devreye girer.
document.documentElement.dataset.tema = tema;

// Üst çubuktaki tema butonu
function temaDegistir() {
  if (document.documentElement.dataset.tema === "koyu") {
    tema = "acik";
  } else {
    tema = "koyu";
  }
  document.documentElement.dataset.tema = tema;
  localStorage.setItem(TEMA_ANAHTARI, tema);
  temaButonunuGuncelle();
}

// Butonun ekran okuyucuya söylediği yazı: hangi temaya geçeceğini söyler.
function temaButonunuGuncelle() {
  const buton = document.getElementById("tema-buton");
  if (tema === "koyu") {
    buton.setAttribute("aria-label", "Açık temaya geç");
  } else {
    buton.setAttribute("aria-label", "Koyu temaya geç");
  }
}

// Sayfa tamamen yüklenince butonun yazısını ayarla.
document.addEventListener("DOMContentLoaded", temaButonunuGuncelle);
