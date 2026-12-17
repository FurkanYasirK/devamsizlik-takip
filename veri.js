// Ortak veri dosyası
// Ana sayfa (index.html) ve yönetim paneli (admin.html) aynı dersleri kullanır.
// İki sayfa da bu dosyayı yükler, böylece dersler tek bir yerden okunur ve kaydedilir.

// Bir dersin alanları:
//   id          benzersiz numara, otomatik verilir (1, 2, 3 ...)
//   ad          ders adı, örn. "Web Programlama"
//   kod         ders kodu, örn. "BİL201"
//   hoca        öğretim görevlisi
//   gun         dersin günü, örn. "Pazartesi"
//   saat        başlangıç saati, örn. "09:00"
//   derslik     sınıf, örn. "D-104" (boş olabilir)
//   hak         devamsızlık hakkı (hafta)
//   gelmedigim  gelmediğim hafta sayısı
//   gecmis      gelmediğim günlerin tarihleri, örn. ["2026-10-05", "2026-11-02"]
//   eklenme     eklendiği tarih ve saat

const DERS_ANAHTARI = "devamsizlik-dersler"; // Derslerin localStorage'daki adı
const ID_ANAHTARI = "devamsizlik-son-id";    // En son verilen ID'nin localStorage'daki adı

// Haftanın günleri. Ders programı ve formdaki gün listesi bu sırayı kullanır.
const GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

// Günlerin kısaltmaları, GUNLER listesiyle aynı sırada. Kart bandında ve tabloda kullanılır.
const KISA_GUNLER = ["Pzt", "Sal", "Çrş", "Prş", "Cum", "Cmt"];

// Kayıtlı dersleri okur ve liste olarak döndürür.
function dersleriOku() {
  const kayit = localStorage.getItem(DERS_ANAHTARI);
  if (kayit === null) {
    return [];
  }

  const liste = JSON.parse(kayit);

  // Eski sürümlerde kaydedilen derslerde bazı alanlar yok.
  // Eksik olanları doldurup tekrar kaydediyoruz, eski dersler kaybolmasın.
  let eksikVardi = false;
  for (let i = 0; i < liste.length; i++) {
    const ders = liste[i];
    if (ders.id === undefined) {
      ders.id = yeniId(liste);
      ders.kod = "";
      ders.hoca = "";
      ders.gun = "";
      ders.saat = "";
      ders.derslik = "";
      ders.eklenme = new Date().toISOString();
      eksikVardi = true;
    }
    if (ders.gecmis === undefined) {
      ders.gecmis = [];
      eksikVardi = true;
    }
  }
  if (eksikVardi) {
    dersleriKaydet(liste);
  }

  return liste;
}

// Ders listesini kaydeder. localStorage sadece yazı sakladığı için liste JSON yazısına çevrilir.
function dersleriKaydet(liste) {
  localStorage.setItem(DERS_ANAHTARI, JSON.stringify(liste));
}

// Yeni bir ders için benzersiz ID verir.
// Son verilen ID ayrıca saklanır. Böylece silinen dersin ID'si başka derse tekrar verilmez.
function yeniId(liste) {
  let son = Number(localStorage.getItem(ID_ANAHTARI)); // Kayıt yoksa 0 olur

  // Güvenlik için: listedeki en büyük ID'den küçük bir sayı verilmesin.
  for (let i = 0; i < liste.length; i++) {
    if (liste[i].id > son) {
      son = liste[i].id;
    }
  }

  son++;
  localStorage.setItem(ID_ANAHTARI, son);
  return son;
}

// ID'yi kartta görünen numaraya çevirir: 4 → "No. 004"
function noYaz(id) {
  // padStart, yazının başına 3 hane olana kadar "0" ekler.
  return "No. " + String(id).padStart(3, "0");
}

// Dersin kalan hakkına göre durum rengini bulur: yesil, sari veya kirmizi.
// Bu adlar style.css'teki .yesil .sari .kirmizi sınıflarıdır.
function renkBul(ders) {
  const kalan = ders.hak - ders.gelmedigim;
  if (kalan >= 2) {
    return "yesil";
  } else if (kalan === 1) {
    return "sari";
  } else {
    return "kirmizi";
  }
}

// Rengin ekranda yazılacak karşılığı.
function durumYazisi(renk) {
  if (renk === "yesil") {
    return "Güvende";
  } else if (renk === "sari") {
    return "Son hak";
  } else {
    return "Hak bitti";
  }
}

// Bugünün adını verir: "Perşembe" gibi. Pazar günü ders olmadığı için "Pazar" döner.
function bugununGunu() {
  // getDay(): 0 Pazar, 1 Pazartesi ... 6 Cumartesi
  const sira = new Date().getDay();
  if (sira === 0) {
    return "Pazar";
  }
  return GUNLER[sira - 1];
}

// "2026-10-05" gibi bir tarihi "5 Ekim Pazartesi" şeklinde yazar.
function gunYaz(tarih) {
  return new Date(tarih + "T12:00:00").toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    weekday: "long",
  });
}

// Bugünün tarihini "2026-12-17" şeklinde verir. Devamsızlık geçmişine bu yazı kaydedilir.
function bugununTarihi() {
  const simdi = new Date();
  const ay = String(simdi.getMonth() + 1).padStart(2, "0");
  const gun = String(simdi.getDate()).padStart(2, "0");
  return simdi.getFullYear() + "-" + ay + "-" + gun;
}


// ---------- Örnek veri ----------
// Dersleri tek tek eklemeden siteyi denemek için hazır dersler.
// Hocalar ve dersler uydurmadır, sadece deneme içindir.

// Dönemin ilk pazartesisi. Devamsızlık tarihleri bu günden hesaplanır.
const DONEM_BASI = new Date(2026, 8, 21); // Ay 0'dan başlar: 8 = Eylül

// Kaçıncı haftanın hangi günü olduğunu "2026-10-05" şeklinde tarihe çevirir.
function donemTarihi(hafta, gun) {
  const tarih = new Date(DONEM_BASI);
  // Her hafta 7 gün ileri, sonra dersin günü kadar ileri (Pazartesi 0, Salı 1 ...)
  tarih.setDate(tarih.getDate() + (hafta - 1) * 7 + GUNLER.indexOf(gun));
  const ay = String(tarih.getMonth() + 1).padStart(2, "0");
  const gunNo = String(tarih.getDate()).padStart(2, "0");
  return tarih.getFullYear() + "-" + ay + "-" + gunNo;
}

// Örnek dersleri hazırlar. haftalar: gelinmeyen haftaların numaraları
function ornekDers(ad, kod, hoca, gun, saat, derslik, haftalar) {
  const gecmis = [];
  for (let i = 0; i < haftalar.length; i++) {
    gecmis.push(donemTarihi(haftalar[i], gun));
  }
  return {
    ad: ad,
    kod: kod,
    hoca: hoca,
    gun: gun,
    saat: saat,
    derslik: derslik,
    hak: 4,
    gelmedigim: haftalar.length,
    gecmis: gecmis,
  };
}

// Kayıtlı dersleri siler, yerine örnek dersleri koyar ve yeni listeyi döndürür.
function ornekDersleriYukle() {
  const ornekler = [
    ornekDers("Web Programlama", "BİL201", "Dr. Öğr. Üyesi Mehmet Yılmaz", "Pazartesi", "09:00", "D-104", [2, 6, 9]),
    ornekDers("Veri Tabanı Yönetimi", "BİL203", "Öğr. Gör. Zeynep Arslan", "Pazartesi", "13:00", "Lab-1", [4]),
    ornekDers("Mobil Programlama", "BİL305", "Öğr. Gör. Ayşe Kaya", "Salı", "10:00", "Lab-2", []),
    ornekDers("İşletim Sistemleri", "BİL207", "Dr. Öğr. Üyesi Can Öztürk", "Çarşamba", "09:00", "D-201", [3, 10]),
    ornekDers("Yazılım Mühendisliği", "BİL302", "Doç. Dr. Elif Demir", "Perşembe", "10:00", "D-201", [1, 3, 5, 8, 11]),
    ornekDers("Mesleki İngilizce", "ING201", "Okt. Selin Aydın", "Perşembe", "14:00", "B-12", [7, 12]),
    ornekDers("Web Proje Yönetimi", "BİL309", "Öğr. Gör. Murat Şahin", "Cuma", "11:00", "Lab-3", [5]),
  ];

  // Numaralar 1'den başlasın diye son ID sıfırlanır.
  localStorage.setItem(ID_ANAHTARI, 0);
  const liste = [];
  for (let i = 0; i < ornekler.length; i++) {
    ornekler[i].id = yeniId(liste);
    // Eklenme saatleri birer dakika arayla, böylece "son eklenenler" sırası belli olur.
    ornekler[i].eklenme = new Date(Date.now() - (ornekler.length - i) * 60000).toISOString();
    liste.push(ornekler[i]);
  }

  dersleriKaydet(liste);
  return liste;
}
