// Devamsızlık Asistanı: ana sayfadaki yapay zekâ sohbeti
// Soruyu ve derslerin özetini ara sunucuya gönderir (asistan-sunucu/worker.js), gelen cevabı ekrana yazar.
// Kalan hakları yapay zekâ değil bu dosya hesaplar. Model sadece hazır bilgiyi yorumlar.
// dersler listesi app.js dosyasından, GUNLER ve bugununGunu veri.js dosyasından gelir.

// Asistana giden yollar. Bazı mobil hatlar workers.dev adresini açmıyor,
// o zaman ikinci yol kullanılır: Google Apps Script soruyu aynı sunucuya iletir (google-yedek.gs).
// bekleme: cevap için en fazla kaç milisaniye beklenir
const YOLLAR = [
  { adres: "https://devamsizlik-asistani.furkanyasir68.workers.dev", bekleme: 15000 },
  { adres: "https://script.google.com/macros/s/AKfycbxM_ijicYPxtmrYUcDXbDM8bFw-7TPwvNDRbzxB2i2LW3GIBYlF-jca4lM5xSwOKwT2/exec", bekleme: 40000 },
];

// Çalışan yolun sırası. Birinci yol açılmazsa sonraki sorular doğrudan ikinciden gider.
let calisanYol = 0;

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

// Bilgiyi sunucuya gönderir, cevabı döndürür. Bir yol açılmazsa sıradakini dener.
async function sunucuyaSor(bilgi) {
  for (let i = calisanYol; i < YOLLAR.length; i++) {
    try {
      const yanit = await fetch(YOLLAR[i].adres, {
        method: "POST",
        // text/plain: tarayıcı önceden izin sorgusu (CORS) göndermez, Google bu sorguyu desteklemiyor
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(bilgi),
        signal: AbortSignal.timeout(YOLLAR[i].bekleme),
      });
      const veri = await yanit.json();
      calisanYol = i;
      return veri;
    } catch (hata) {
      console.log((i + 1) + ". yol açılmadı:", hata.message);
    }
  }
  calisanYol = 0; // Hiçbiri açılmadı, bir sonraki soruda baştan dene
  return { hata: "Asistana ulaşılamadı. İnternetini kontrol edip tekrar dene." };
}

// Soruyu gönderir, cevabı bekler ve ekrana yazar.
// async/await C#'takiyle aynı mantık: cevap gelene kadar bekler ama sayfa donmaz.
async function asistanaSor(soru) {
  mesajEkle("ogrenci", soru);
  const cevapKutusu = mesajEkle("asistan", "Derslerine bakıyorum…");
  cevapKutusu.classList.add("bekliyor");
  dugmeleriKapat(true);

  const veri = await sunucuyaSor({ soru: soru, dersler: dersleriYaziyaCevir(), sohbet: sohbet });
  if (veri.cevap) {
    const cevap = veri.cevap.replaceAll("**", "");
    cevapKutusu.textContent = cevap;
    sohbet.push({ kim: "ogrenci", yazi: soru });
    sohbet.push({ kim: "asistan", yazi: cevap });
  } else {
    cevapKutusu.textContent = veri.hata || "Asistan cevap veremedi. Tekrar dene.";
    cevapKutusu.classList.add("hatali");
  }

  cevapKutusu.classList.remove("bekliyor");
  dugmeleriKapat(false);
  const alan = document.getElementById("sohbet-alani");
  alan.scrollTop = alan.scrollHeight;
}
