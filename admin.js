// Devamsızlık Takip: yönetim paneli
// Dersler burada eklenir (Create), listelenir (Read), güncellenir (Update) ve silinir (Delete).
// Ortak fonksiyonlar (dersleriOku, dersleriKaydet, yeniId, renkBul, noYaz ...) veri.js dosyasındadır.
// Ana sayfa da aynı kaydı okuduğu için burada yapılan her değişiklik siteye de yansır.

// Dersleri tutan liste. Sayfa açılınca kayıtlı dersler okunur.
let dersler = dersleriOku();

// Düzenlenen dersin ID'si. Yeni ders eklenirken null olur.
let duzenlenenId = null;

// Onay penceresinde "evet" denirse çalışacak fonksiyon (silme veya örnek veri yükleme).
let onaylaninca = null;


// ---------- Ortak yardımcılar ----------

// ID'si verilen dersi listede bulur. Bulamazsa null döndürür.
function dersBul(id) {
  for (let i = 0; i < dersler.length; i++) {
    if (dersler[i].id === id) {
      return dersler[i];
    }
  }
  return null;
}

// Listeyi kaydeder ve paneldeki her şeyi (istatistik, listeler, tablo) yeniden çizer.
function kaydetVeGoster() {
  dersleriKaydet(dersler);
  hepsiniGoster();
}

function hepsiniGoster() {
  istatistikleriGoster();
  sonEklenenleriGoster();
  riskliDersleriGoster();
  tabloyuGoster();
  document.getElementById("menu-sayi").textContent = dersler.length;
}

// Eklenme tarihini "17 Aralık 14:32" şeklinde yazar.
function tarihYaz(tarih) {
  return new Date(tarih).toLocaleString("tr-TR", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Tabloya bir hücre ekler. Yazı textContent ile eklenir, içine HTML yazılsa bile düz yazı görünür.
function hucreEkle(satir, yazi) {
  const hucre = document.createElement("td");
  hucre.textContent = yazi;
  satir.appendChild(hucre);
  return hucre;
}

// Durum etiketi: "Güvende", "Son hak" veya "Hak bitti"
function durumEtiketi(ders) {
  const renk = renkBul(ders);
  const etiket = document.createElement("span");
  etiket.className = "durum " + renk;
  etiket.textContent = durumYazisi(renk);
  return etiket;
}

// Küçük delik sırası: kullanılan haklar delinmiş, kalanlar dolu, aşan haftalar kırmızı çarpı.
function kucukDelikler(ders) {
  const kutu = document.createElement("span");
  kutu.className = "delikler kucuk " + renkBul(ders);
  kutu.setAttribute("role", "img");
  kutu.setAttribute("aria-label", ders.hak + " haktan " + ders.gelmedigim + " tanesi kullanıldı");

  const toplam = Math.max(ders.hak, ders.gelmedigim);
  for (let k = 0; k < toplam; k++) {
    const delik = document.createElement("i");
    delik.className = "delik";
    if (k >= ders.hak) {
      delik.className += " asim";
    } else if (k < ders.gelmedigim) {
      delik.className += " delinmis";
    }
    kutu.appendChild(delik);
  }
  return kutu;
}


// ---------- Menü: hangi bölüm görünecek ----------

// Adres çubuğundaki # kısmına göre tek bir bölümü gösterir.
//   #genel        Genel bakış
//   #dersler      Dersler tablosu
//   #ekle         Boş form (yeni ders)
//   #duzenle-5    5 numaralı dersin bilgileriyle dolu form
function bolumuGoster() {
  let bolum = location.hash.slice(1); // "#dersler" → "dersler"

  if (bolum.startsWith("duzenle-")) {
    const id = Number(bolum.slice(8)); // "duzenle-5" → 5
    const ders = dersBul(id);
    if (ders !== null) {
      formuDoldur(ders);
      bolum = "ekle";
    } else {
      bolum = "dersler"; // Ders bulunamadıysa (silinmişse) tabloya dön
    }
  } else if (bolum === "ekle") {
    formuTemizle();
  } else if (bolum !== "dersler") {
    bolum = "genel";
  }

  // Seçilen bölüm görünür, diğerleri gizlenir.
  const bolumler = document.querySelectorAll(".gorunum");
  for (let i = 0; i < bolumler.length; i++) {
    bolumler[i].hidden = bolumler[i].id !== bolum;
  }

  // Menüde açık olan bölümün linki işaretlenir. Düzenleme sırasında "Dersler" işaretli kalır.
  let isaretli = bolum;
  if (bolum === "ekle" && duzenlenenId !== null) {
    isaretli = "dersler";
  }
  const linkler = document.querySelectorAll(".menu-link");
  for (let i = 0; i < linkler.length; i++) {
    if (linkler[i].getAttribute("href") === "#" + isaretli) {
      linkler[i].setAttribute("aria-current", "page");
    } else {
      linkler[i].removeAttribute("aria-current");
    }
  }

  // Bölüm değişince işlem mesajı silinir, sayfa en üste kayar.
  if (bolum !== "dersler") {
    document.getElementById("islem-mesaji").textContent = "";
  }
  window.scrollTo(0, 0);
}

// Menüdeki bir linke basılınca adres değişir, tarayıcı "hashchange" olayını gönderir.
window.addEventListener("hashchange", bolumuGoster);


// ---------- Genel bakış (Dashboard) ----------

function istatistikleriGoster() {
  let yesil = 0;
  let sari = 0;
  let kirmizi = 0;
  let toplamDevamsizlik = 0;
  let toplamKalan = 0;

  for (let i = 0; i < dersler.length; i++) {
    const ders = dersler[i];
    const renk = renkBul(ders);
    if (renk === "yesil") {
      yesil++;
    } else if (renk === "sari") {
      sari++;
    } else {
      kirmizi++;
    }
    toplamDevamsizlik += ders.gelmedigim;
    toplamKalan += Math.max(ders.hak - ders.gelmedigim, 0); // Aşılan hak eksi sayılmaz
  }

  document.getElementById("ist-toplam").textContent = dersler.length;
  document.getElementById("ist-devamsizlik").textContent = toplamDevamsizlik;
  document.getElementById("ist-kalan").textContent = toplamKalan;
  document.getElementById("ist-yesil").textContent = yesil;
  document.getElementById("ist-sari").textContent = sari;
  document.getElementById("ist-kirmizi").textContent = kirmizi;

  // Dağılım çubuğu: her renk, ders sayısına oranla yer kaplar (flex-grow).
  document.getElementById("parca-yesil").style.flexGrow = yesil;
  document.getElementById("parca-sari").style.flexGrow = sari;
  document.getElementById("parca-kirmizi").style.flexGrow = kirmizi;
  document.getElementById("dagilim-cubugu").hidden = dersler.length === 0;
  document.getElementById("dagilim-cubugu").setAttribute("aria-label",
    yesil + " ders güvende, " + sari + " ders son hakta, " + kirmizi + " dersin hakkı bitti");
}

// Genel bakıştaki listelerin bir satırı: ders adı (düzenleme linki), bilgi yazısı, sağda içerik.
function listeSatiri(ders, bilgi, sag) {
  const satir = document.createElement("li");
  satir.className = "liste-satir";
  satir.innerHTML = `
    <span class="liste-no">${noYaz(ders.id)}</span>
    <div class="liste-ders">
      <a class="liste-ad" href="#duzenle-${ders.id}"></a>
      <span class="liste-bilgi"></span>
    </div>
  `;
  satir.querySelector(".liste-ad").textContent = ders.ad;
  satir.querySelector(".liste-bilgi").textContent = bilgi;
  satir.appendChild(sag);
  return satir;
}

// En son eklenen 5 dersi listeler.
function sonEklenenleriGoster() {
  // slice() listenin kopyasını alır, böylece sıralama asıl listeyi değiştirmez.
  const sirali = dersler.slice();
  sirali.sort(function (a, b) {
    // Tarihler "2026-12-17T..." şeklinde yazı. b ile a karşılaştırılınca en yeni öne gelir.
    return b.eklenme.localeCompare(a.eklenme);
  });

  const liste = document.getElementById("son-eklenenler");
  liste.innerHTML = "";
  for (let i = 0; i < sirali.length && i < 5; i++) {
    const ders = sirali[i];
    const tarih = document.createElement("span");
    tarih.className = "liste-tarih";
    tarih.textContent = tarihYaz(ders.eklenme);
    liste.appendChild(listeSatiri(ders, ders.kod || "Kod yok", tarih));
  }

  document.getElementById("son-bos").hidden = dersler.length > 0;
}

// Kalan hakkı en az olan 5 dersi listeler.
function riskliDersleriGoster() {
  const sirali = dersler.slice();
  sirali.sort(function (a, b) {
    return (a.hak - a.gelmedigim) - (b.hak - b.gelmedigim);
  });

  const liste = document.getElementById("riskli-dersler");
  liste.innerHTML = "";
  for (let i = 0; i < sirali.length && i < 5; i++) {
    const ders = sirali[i];
    const sag = document.createElement("div");
    sag.className = "liste-sag";
    sag.appendChild(kucukDelikler(ders));
    sag.appendChild(durumEtiketi(ders));
    liste.appendChild(listeSatiri(ders, ders.gelmedigim + " / " + ders.hak + " hafta gelmedim", sag));
  }

  document.getElementById("riskli-bos").hidden = dersler.length > 0;
}


// ---------- Listeleme (Read) ----------

function tabloyuGoster() {
  const aranan = document.getElementById("tablo-arama").value.trim().toLocaleLowerCase("tr");
  const govde = document.getElementById("tablo-govde");
  govde.innerHTML = "";

  let gosterilen = 0;
  for (let i = 0; i < dersler.length; i++) {
    const ders = dersler[i];

    // Satırdaki bütün bilgiler tek yazıda birleştirilir, arama bu yazının içinde yapılır.
    const yazi = (noYaz(ders.id) + " " + ders.ad + " " + ders.kod + " " + ders.hoca + " " +
                  ders.gun + " " + ders.saat + " " + ders.derslik).toLocaleLowerCase("tr");
    if (!yazi.includes(aranan)) {
      continue; // Aramaya uymuyorsa bu dersi atla, sonrakine geç
    }

    const satir = document.createElement("tr");
    hucreEkle(satir, noYaz(ders.id)).className = "id-hucre";
    hucreEkle(satir, ders.ad).className = "ad-hucre";
    hucreEkle(satir, ders.kod).className = "kisa-hucre";
    hucreEkle(satir, ders.hoca);
    // Gün kısaltılarak yazılır ("Pzt 09:00"), tablo daha az yer kaplar.
    let gunSaat = "";
    if (ders.gun !== "") {
      gunSaat = KISA_GUNLER[GUNLER.indexOf(ders.gun)] + " " + ders.saat;
    }
    hucreEkle(satir, gunSaat).className = "kisa-hucre";
    hucreEkle(satir, ders.derslik);

    // Devamsızlık: küçük delikler ve "3 / 4"
    const devamsizlik = hucreEkle(satir, "");
    devamsizlik.className = "devamsizlik-hucre";
    devamsizlik.appendChild(kucukDelikler(ders));
    const sayi = document.createElement("span");
    sayi.textContent = ders.gelmedigim + " / " + ders.hak;
    devamsizlik.appendChild(sayi);

    hucreEkle(satir, "").appendChild(durumEtiketi(ders));

    // Düzenle ve Sil butonları. ID bir sayı olduğu için onclick içine güvenle yazılabilir.
    const islemler = hucreEkle(satir, "");
    islemler.className = "islem-hucre";
    islemler.innerHTML = `
      <a class="tablo-buton" href="#duzenle-${ders.id}">Düzenle</a>
      <button class="tablo-buton sil" type="button" onclick="silmeyiSor(${ders.id})">Sil</button>
    `;

    govde.appendChild(satir);
    gosterilen++;
  }

  document.querySelector(".tablo-kutu").hidden = gosterilen === 0;
  document.getElementById("tablo-bos").hidden = dersler.length > 0;
  document.getElementById("tablo-sonuc-yok").hidden = dersler.length === 0 || gosterilen > 0;
}


// ---------- Ekleme (Create) ve güncelleme (Update) formu ----------

// Formdaki alanların id'leri. Hata mesajlarının id'si "hata-" ile başlar: hata-ad, hata-kod ...
const ZORUNLU_ALANLAR = ["ad", "kod", "hoca", "gun", "saat", "hak", "gelmedigim"];

// Formu boşaltır ve "Yeni ders" haline getirir.
function formuTemizle() {
  duzenlenenId = null;
  document.getElementById("ders-formu").reset();
  hatalariTemizle();
  document.getElementById("form-baslik").textContent = "Yeni ders";
  document.getElementById("kaydet-buton").textContent = "Dersi ekle";
}

// Düzenle butonu: dersin bilgilerini forma aktarır.
function formuDoldur(ders) {
  duzenlenenId = ders.id;
  hatalariTemizle();
  document.getElementById("f-ad").value = ders.ad;
  document.getElementById("f-kod").value = ders.kod;
  document.getElementById("f-hoca").value = ders.hoca;
  document.getElementById("f-gun").value = ders.gun;
  document.getElementById("f-saat").value = ders.saat;
  document.getElementById("f-derslik").value = ders.derslik;
  document.getElementById("f-hak").value = ders.hak;
  document.getElementById("f-gelmedigim").value = ders.gelmedigim;
  document.getElementById("form-baslik").textContent = "Dersi düzenle · " + noYaz(ders.id);
  document.getElementById("kaydet-buton").textContent = "Değişiklikleri kaydet";
}

function hatalariTemizle() {
  for (let i = 0; i < ZORUNLU_ALANLAR.length; i++) {
    hataYaz(ZORUNLU_ALANLAR[i], "");
  }
}

// Bir alanın altına hata yazar. Yazı boşsa hatayı kaldırır.
function hataYaz(alan, mesaj) {
  document.getElementById("hata-" + alan).textContent = mesaj;
  const kutu = document.getElementById("f-" + alan);
  if (mesaj === "") {
    kutu.removeAttribute("aria-invalid");
  } else {
    kutu.setAttribute("aria-invalid", "true"); // CSS bu alanı kırmızı çerçeveyle gösterir
  }
}

// Zorunlu alanları kontrol eder. Hepsi doğruysa true, bir hata varsa false döndürür.
function formuKontrolEt() {
  hatalariTemizle();
  let dogru = true;

  if (document.getElementById("f-ad").value.trim() === "") {
    hataYaz("ad", "Ders adını yaz.");
    dogru = false;
  }
  if (document.getElementById("f-kod").value.trim() === "") {
    hataYaz("kod", "Ders kodunu yaz.");
    dogru = false;
  }
  if (document.getElementById("f-hoca").value.trim() === "") {
    hataYaz("hoca", "Öğretim görevlisini yaz.");
    dogru = false;
  }
  if (document.getElementById("f-gun").value === "") {
    hataYaz("gun", "Dersin gününü seç.");
    dogru = false;
  }
  if (document.getElementById("f-saat").value === "") {
    hataYaz("saat", "Başlangıç saatini gir.");
    dogru = false;
  }

  const hak = document.getElementById("f-hak").value;
  if (hak === "" || Number(hak) < 1 || Number(hak) > 14 || !Number.isInteger(Number(hak))) {
    hataYaz("hak", "1 ile 14 arasında tam sayı gir.");
    dogru = false;
  }

  const gelmedigim = document.getElementById("f-gelmedigim").value;
  if (gelmedigim === "" || Number(gelmedigim) < 0 || Number(gelmedigim) > 14 || !Number.isInteger(Number(gelmedigim))) {
    hataYaz("gelmedigim", "0 ile 14 arasında tam sayı gir.");
    dogru = false;
  }

  // Hata varsa imleç hatalı ilk alana gider.
  if (!dogru) {
    document.querySelector("[aria-invalid='true']").focus();
  }
  return dogru;
}

// Formdaki "Dersi ekle" / "Değişiklikleri kaydet" butonu
function formuKaydet(olay) {
  olay.preventDefault(); // Formun sayfayı yenilemesini engeller

  if (!formuKontrolEt()) {
    return;
  }

  // Formdaki bilgiler. Ders kodu büyük harfe çevrilir: "bil201" → "BİL201"
  const bilgiler = {
    ad: document.getElementById("f-ad").value.trim(),
    kod: document.getElementById("f-kod").value.trim().toLocaleUpperCase("tr"),
    hoca: document.getElementById("f-hoca").value.trim(),
    gun: document.getElementById("f-gun").value,
    saat: document.getElementById("f-saat").value,
    derslik: document.getElementById("f-derslik").value.trim(),
    hak: Number(document.getElementById("f-hak").value),
    gelmedigim: Number(document.getElementById("f-gelmedigim").value),
  };

  let mesaj;
  if (duzenlenenId === null) {
    // Yeni ders (Create): ID, eklenme tarihi ve boş geçmiş otomatik verilir.
    bilgiler.id = yeniId(dersler);
    bilgiler.eklenme = new Date().toISOString();
    bilgiler.gecmis = [];
    dersler.push(bilgiler);
    mesaj = bilgiler.ad + " eklendi (" + noYaz(bilgiler.id) + ").";
  } else {
    // Güncelleme (Update): ID, eklenme tarihi ve geçmiş aynı kalır, diğer alanlar değişir.
    const ders = dersBul(duzenlenenId);
    ders.ad = bilgiler.ad;
    ders.kod = bilgiler.kod;
    ders.hoca = bilgiler.hoca;
    ders.gun = bilgiler.gun;
    ders.saat = bilgiler.saat;
    ders.derslik = bilgiler.derslik;
    ders.hak = bilgiler.hak;
    ders.gelmedigim = bilgiler.gelmedigim;
    // Gelmediğim sayı azaltıldıysa geçmişteki fazla tarihler sondan silinir.
    while (ders.gecmis.length > ders.gelmedigim) {
      ders.gecmis.pop();
    }
    mesaj = ders.ad + " güncellendi.";
  }

  kaydetVeGoster();
  formuTemizle();

  // Kayıttan sonra tabloya geçilir, ders tabloda hemen görünür.
  document.getElementById("tablo-arama").value = "";
  location.hash = "#dersler";
  tabloyuGoster();
  document.getElementById("islem-mesaji").textContent = mesaj;
}


// ---------- Onay penceresi ----------

// Onay penceresini açar. islem: "Evet"e basılırsa çalışacak fonksiyon.
function onayIste(baslik, yazi, butonYazisi, islem) {
  document.getElementById("onay-baslik").textContent = baslik;
  document.getElementById("onay-yazi").textContent = yazi;
  document.getElementById("onay-buton").textContent = butonYazisi;
  onaylaninca = islem;
  document.getElementById("onay-penceresi").showModal();
}

function onayiKapat() {
  onaylaninca = null;
  document.getElementById("onay-penceresi").close();
}

// Penceredeki kırmızı buton: bekleyen işlemi çalıştırır.
function onayla() {
  const islem = onaylaninca;
  onayiKapat();
  islem();
}


// ---------- Silme (Delete) ----------

// Sil butonu: önce onay penceresini açar, ders hemen silinmez.
function silmeyiSor(id) {
  const ders = dersBul(id);
  onayIste(
    "Ders silinsin mi?",
    noYaz(ders.id) + " " + ders.ad + " hem panelden hem siteden kaldırılacak. Bu işlem geri alınamaz.",
    "Sil",
    function () {
      dersiSil(id);
    }
  );
}

// Onaylanınca dersi listeden çıkarır ve kaydeder.
function dersiSil(id) {
  const ders = dersBul(id);

  // filter, şartı sağlayanlardan yeni bir liste yapar: silinecek ders dışındaki bütün dersler.
  dersler = dersler.filter(function (d) {
    return d.id !== id;
  });

  kaydetVeGoster();
  document.getElementById("islem-mesaji").textContent = ders.ad + " silindi.";
}


// ---------- Örnek veri ----------

// "Örnek veri yükle" butonu. Kayıtlı ders varsa önce onay sorulur, çünkü onlar silinecek.
function ornekVeriSor() {
  if (dersler.length === 0) {
    ornekVeriYukle();
    return;
  }
  onayIste(
    "Örnek veriler yüklensin mi?",
    "Kayıtlı " + dersler.length + " ders silinecek, yerine 7 örnek ders gelecek. Bu işlem geri alınamaz.",
    "Örnekleri yükle",
    ornekVeriYukle
  );
}

function ornekVeriYukle() {
  dersler = ornekDersleriYukle();
  hepsiniGoster();
  location.hash = "#dersler";
  document.getElementById("islem-mesaji").textContent = "7 örnek ders yüklendi.";
}


// ---------- Başlangıç ----------

// Ana sayfa başka sekmede açıksa ve orada + / − ile devamsızlık değişirse panel de güncellenir.
window.addEventListener("storage", function (olay) {
  if (olay.key === DERS_ANAHTARI) {
    dersler = dersleriOku();
    hepsiniGoster();
  }
});

hepsiniGoster();
bolumuGoster();
