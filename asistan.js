// Devamsızlık Asistanı: ana sayfadaki yapay zekâ sohbeti
// Soruyu ve derslerin özetini ara sunucuya gönderir (asistan-sunucu/worker.js), gelen cevabı ekrana yazar.
// Kalan hakları yapay zekâ değil bu dosya hesaplar. Model sadece hazır bilgiyi yorumlar.
// dersler listesi app.js dosyasından, GUNLER ve bugununGunu veri.js dosyasından gelir.

const ASISTAN_ADRESI = "https://devamsizlik-asistani.furkanyasir68.workers.dev";

// Bu sayfadaki konuşma: { kim: "ogrenci" veya "asistan", yazi: "..." }. Sayfa yenilenince silinir.
const sohbet = [];

// Kalan hakkın ne anlama geldiğini yazar. Eksi sayı, sınırın aşıldığını gösterir.
function hakYazisi(kalan) {
  if (kalan > 0) {
    return kalan + " hafta hakkın kalır";
  } else if (kalan === 0) {
    return "hakkın biter, sınırda olursun ama dersten kalmazsın";
  } else {
    return "sınırı " + (-kalan) + " hafta aşarsın, devamsızlıktan KALIRSIN";
  }
}

// Bir dersin durumunu ve "gelmezsem ne olur" sonuçlarını yazar.
// Model hesap yaparken yanılabildiği için bütün sonuçlar burada hazırlanır.
function dersOzeti(ders) {
  const kalan = ders.hak - ders.gelmedigim;

  let durum;
  if (kalan > 0) {
    durum = kalan + " hafta hakkın var";
  } else if (kalan === 0) {
    durum = "hakkın bitti, sınırdasın ama henüz kalmadın";
  } else {
    durum = "sınırı " + (-kalan) + " hafta aştın, devamsızlıktan kalma durumundasın";
  }

  let devamsizlik = ders.gelmedigim + " hafta devamsızlığın var";
  if (ders.gelmedigim === 0) {
    devamsizlik = "hiç devamsızlığın yok, bütün derslere geldin";
  }

  let yazi = ders.ad + " (" + (ders.gun || "günü girilmemiş") + " " + ders.saat + ")\n" +
    "   Toplam hak " + ders.hak + " hafta, " + devamsizlik + ". Durum: " + durum + ".\n";

  // Sınır aşılana kadar her haftanın sonucu tek tek yazılır.
  const sonHafta = Math.max(kalan + 1, 2);
  for (let hafta = 1; hafta <= sonHafta; hafta++) {
    yazi += "   " + hafta + " hafta daha gelmezsen: " + hakYazisi(kalan - hafta) + ".\n";
  }
  if (kalan >= 0) {
    yazi += "   " + sonHafta + " haftadan fazla gelmezsen de devamsızlıktan KALIRSIN.\n";
  }
  return yazi;
}

// Bütün dersleri modele gönderilecek yazıya çevirir. En riskli ders en üstte olur.
function dersleriYaziyaCevir() {
  const yarinSirasi = (new Date().getDay() + 1) % 7; // 0 Pazar, 1 Pazartesi ...
  const yarin = yarinSirasi === 0 ? "Pazar" : GUNLER[yarinSirasi - 1];
  let yazi = "Bugün: " + bugununGunu() + ". Yarın: " + yarin + ".\n";

  if (dersler.length === 0) {
    return yazi + "Ders listesi boş.";
  }

  const sirali = dersler.slice(); // slice listeyi kopyalar, asıl listenin sırası bozulmaz
  sirali.sort(function (a, b) {
    return (a.hak - a.gelmedigim) - (b.hak - b.gelmedigim);
  });
  yazi += "Dersler (en riskliden en güvenliye):\n";
  for (let i = 0; i < sirali.length; i++) {
    yazi += (i + 1) + ". " + dersOzeti(sirali[i]);
  }
  return yazi;
}

// Konuşma alanına bir mesaj ekler ve eklenen öğeyi döndürür.
function mesajEkle(kim, yazi) {
  const mesaj = document.createElement("li");
  mesaj.className = "mesaj " + kim;
  // textContent: gelen yazının içinde HTML kodu olsa bile çalışmaz, düz yazı görünür.
  mesaj.textContent = yazi;

  const alan = document.getElementById("sohbet-alani");
  alan.hidden = false;
  alan.appendChild(mesaj);
  alan.scrollTop = alan.scrollHeight; // En son mesaj görünsün
  return mesaj;
}

// Hazır soru düğmeleri
function hazirSoru(dugme) {
  asistanaSor(dugme.textContent.trim());
}

// Formdaki "Sor" düğmesi veya Enter tuşu
function soruGonder(olay) {
  olay.preventDefault(); // Form gönderilince sayfa yenilenmesin
  const kutu = document.getElementById("soru");
  const soru = kutu.value.trim();
  if (soru !== "" && !document.getElementById("sor-buton").disabled) {
    kutu.value = "";
    asistanaSor(soru);
  }
}

// Cevap beklenirken düğmeler kapanır, aynı anda iki soru gitmesin.
function dugmeleriKapat(kapali) {
  const dugmeler = document.querySelectorAll("#asistan button");
  for (let i = 0; i < dugmeler.length; i++) {
    dugmeler[i].disabled = kapali;
  }
}

// Soruyu sunucuya gönderir, cevabı bekler ve ekrana yazar.
// async/await C#'takiyle aynı mantık: cevap gelene kadar bekler ama sayfa donmaz.
async function asistanaSor(soru) {
  mesajEkle("ogrenci", soru);
  const cevapKutusu = mesajEkle("asistan", "Derslerine bakıyorum…");
  cevapKutusu.classList.add("bekliyor");
  dugmeleriKapat(true);

  let hataYazisi = "Asistana ulaşılamadı. İnternetini kontrol edip tekrar dene.";
  try {
    const yanit = await fetch(ASISTAN_ADRESI, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ soru: soru, dersler: dersleriYaziyaCevir(), sohbet: sohbet }),
      signal: AbortSignal.timeout(40000), // 40 saniyede cevap gelmezse vazgeç
    });
    const veri = await yanit.json();
    if (!yanit.ok) {
      hataYazisi = veri.hata; // Sunucunun yazdığı açıklama
      throw new Error(veri.hata);
    }
    cevapKutusu.textContent = veri.cevap.replaceAll("**", "");
    sohbet.push({ kim: "ogrenci", yazi: soru });
    sohbet.push({ kim: "asistan", yazi: veri.cevap });
  } catch (hata) {
    cevapKutusu.textContent = hataYazisi;
    cevapKutusu.classList.add("hatali");
  }

  cevapKutusu.classList.remove("bekliyor");
  dugmeleriKapat(false);
  const alan = document.getElementById("sohbet-alani");
  alan.scrollTop = alan.scrollHeight;
}
