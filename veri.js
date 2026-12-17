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
//   eklenme     eklendiği tarih ve saat

const DERS_ANAHTARI = "devamsizlik-dersler"; // Derslerin localStorage'daki adı
const ID_ANAHTARI = "devamsizlik-son-id";    // En son verilen ID'nin localStorage'daki adı

// Kayıtlı dersleri okur ve liste olarak döndürür.
function dersleriOku() {
  const kayit = localStorage.getItem(DERS_ANAHTARI);
  if (kayit === null) {
    return [];
  }

  const liste = JSON.parse(kayit);

  // Panel eklenmeden önce kaydedilen derslerde ID ve yeni alanlar yok.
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
