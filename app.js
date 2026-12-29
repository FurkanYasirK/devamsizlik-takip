// Devamsızlık Takip: ana sayfa
// Dersler yönetim panelinden eklenir, düzenlenir ve silinir. Bu sayfa dersleri gösterir,
// + ve − butonlarıyla devamsızlık işlenir.
// Ortak fonksiyonlar (dersleriOku, dersleriKaydet, renkBul, noYaz ...) veri.js dosyasındadır.

// Dersleri tutan liste. Sayfa açılınca kayıtlı dersler okunur.
let dersler = dersleriOku();

// En son + basılan dersin ID'si. Kartta o deliğe "delinme" animasyonu verilir.
let sonDelinen = null;

// Geçmişi açık olan derslerin ID'leri. Kartlar yeniden çizilince açık kalsınlar diye tutuyoruz.
let acikGecmisler = [];


// ---------- Ortak yardımcılar ----------

// ID'si verilen dersi bulur. Bulamazsa null döndürür.
function dersBul(id) {
  for (let i = 0; i < dersler.length; i++) {
    if (dersler[i].id === id) {
      return dersler[i];
    }
  }
  return null;
}

// Listeyi kaydeder ve sayfadaki her şeyi yeniden çizer.
function kaydetVeGoster() {
  dersleriKaydet(dersler);
  hepsiniGoster();
}

function hepsiniGoster() {
  // Hiç ders yoksa karşılama görünür, geri kalan içerik gizlenir.
  const bos = dersler.length === 0;
  document.getElementById("ilk-acilis").hidden = !bos;
  document.getElementById("bugun").hidden = bos;
  document.getElementById("icerik").hidden = bos;
  document.getElementById("ozet").hidden = bos;

  ozetiGoster();
  bugunuGoster();
  programiGoster();
  kartlariGoster();
  sonDelinen = null; // Animasyon bir kere oynasın
}

// Delik sırasını HTML olarak hazırlar. Kartta büyük, bugün listesinde küçük boyutta kullanılır.
// Kullanılan haklar delinmiş (boş) görünür, kalan haklar dolu, hakkı aşan her hafta kırmızı çarpı.
function delikleriYaz(ders, yeniDelik) {
  let html = "";
  const toplam = Math.max(ders.hak, ders.gelmedigim); // Hak aşıldıysa fazladan delik çizilir

  for (let k = 0; k < toplam; k++) {
    let sinif = "delik";
    if (k >= ders.hak) {
      sinif += " asim";   // Hakkın dışında kalan devamsızlık
    } else if (k < ders.gelmedigim) {
      sinif += " delinmis"; // Kullanılmış hak
    }
    // Son basılan + ile delinen delik animasyonlu çizilir.
    if (yeniDelik && k === ders.gelmedigim - 1) {
      sinif += " yeni";
    }
    html += `<i class="${sinif}"></i>`;
  }
  return html;
}

// Ekran okuyucunun okuyacağı yazı: "4 haktan 1'i kullanıldı"
function delikAciklamasi(ders) {
  return ders.hak + " haktan " + ders.gelmedigim + " tanesi kullanıldı";
}

// Kart bandındaki "BİL201 · Pzt 09:00 · D-104" satırını hazırlar. Boş olan bilgiler atlanır.
function bilgiSatiri(ders) {
  const parcalar = [];
  if (ders.kod !== "") {
    parcalar.push(ders.kod);
  }
  if (ders.gun !== "") {
    // Günün kısaltması: "Pazartesi" → "Pzt"
    parcalar.push(KISA_GUNLER[GUNLER.indexOf(ders.gun)] + " " + ders.saat);
  }
  if (ders.derslik !== "") {
    parcalar.push(ders.derslik);
  }
  // join, yazıları araya " · " koyarak birleştirir, C#'taki string.Join gibi.
  return parcalar.join(" · ");
}


// ---------- 1. Üst çubuktaki özet ----------

function ozetiGoster() {
  let sari = 0;
  let kirmizi = 0;
  for (let i = 0; i < dersler.length; i++) {
    const renk = renkBul(dersler[i]);
    if (renk === "sari") {
      sari++;
    } else if (renk === "kirmizi") {
      kirmizi++;
    }
  }
  document.getElementById("ozet-ders").textContent = dersler.length;
  document.getElementById("ozet-sari").textContent = sari;
  document.getElementById("ozet-kirmizi").textContent = kirmizi;
}

// Üst çubuktaki "Son hakta" / "Hakkı biten" sayısına basınca:
// durum filtresi o renge ayarlanır ve sayfa "Derslerim" bölümüne kayar.
function durumaGit(renk) {
  document.getElementById("durum-filtresi").value = renk;
  document.getElementById("arama").value = "";
  kartlariGoster();
  document.getElementById("dersler-baslik").scrollIntoView({ behavior: "smooth" });
}


// ---------- 2. Bugünün dersleri ----------

function bugunuGoster() {
  const bugun = bugununGunu();
  const tarih = new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
  document.getElementById("bugun-baslik").textContent = "Bugün · " + bugun + " " + tarih;

  // Bugünün derslerini bul ve saate göre sırala.
  const bugunkuler = [];
  for (let i = 0; i < dersler.length; i++) {
    if (dersler[i].gun === bugun) {
      bugunkuler.push(dersler[i]);
    }
  }
  bugunkuler.sort(function (a, b) {
    return a.saat.localeCompare(b.saat);
  });

  const liste = document.getElementById("bugun-listesi");
  liste.innerHTML = "";
  for (let i = 0; i < bugunkuler.length; i++) {
    const ders = bugunkuler[i];
    const renk = renkBul(ders);
    // Bugün için zaten "gelmedim" işaretlendiyse geçmişte bugünün tarihi vardır.
    const bugunYok = ders.gecmis.includes(bugununTarihi());

    const satir = document.createElement("li");
    satir.className = "bugun-satir " + renk;

    let islem;
    if (bugunYok) {
      islem = `<span class="isaret">Yok yazıldı</span>
               <button class="yazi-buton" type="button" onclick="azalt(${ders.id})">Geri al</button>`;
    } else {
      islem = `<button class="ikinci-buton kucuk" type="button" onclick="artir(${ders.id})">Gelmedim</button>`;
    }

    satir.innerHTML = `
      <span class="bugun-saat">${ders.saat}</span>
      <div class="bugun-ders">
        <a class="bugun-ad" href="#ders-${ders.id}"></a>
        <span class="bugun-bilgi"></span>
      </div>
      <span class="delikler kucuk" role="img" aria-label="${delikAciklamasi(ders)}">${delikleriYaz(ders, false)}</span>
      <div class="bugun-islem">${islem}</div>
    `;
    // Kullanıcının yazdığı bilgiler textContent ile yazılır, HTML kodu çalışmaz.
    satir.querySelector(".bugun-ad").textContent = ders.ad;
    // Saat solda büyük yazdığı için burada sadece kod ve derslik var.
    // filter(Boolean) boş yazıları listeden atar, böylece derslik boşsa sonda " · " kalmaz.
    satir.querySelector(".bugun-bilgi").textContent = [ders.kod, ders.derslik].filter(Boolean).join(" · ");
    liste.appendChild(satir);
  }

  document.getElementById("bugun-bos").hidden = bugunkuler.length > 0;
}


// ---------- 3. Haftalık program ----------

function programiGoster() {
  const program = document.getElementById("program");
  program.innerHTML = "";
  const bugun = bugununGunu();

  // Cumartesi dersi yoksa Cumartesi sütunu gösterilmez.
  let gunSayisi = 5;
  for (let i = 0; i < dersler.length; i++) {
    if (dersler[i].gun === "Cumartesi") {
      gunSayisi = 6;
    }
  }
  program.style.setProperty("--gun-sayisi", gunSayisi);

  for (let g = 0; g < gunSayisi; g++) {
    const gun = GUNLER[g];

    // O günün derslerini saate göre sırala.
    const gununDersleri = [];
    for (let i = 0; i < dersler.length; i++) {
      if (dersler[i].gun === gun) {
        gununDersleri.push(dersler[i]);
      }
    }
    gununDersleri.sort(function (a, b) {
      return a.saat.localeCompare(b.saat);
    });

    const sutun = document.createElement("div");
    sutun.className = "gun";
    if (gun === bugun) {
      sutun.className += " bugun";
    }

    let html = `<h3 class="gun-ad">${gun}`;
    if (gun === bugun) {
      html += ` <span class="bugun-etiket">Bugün</span>`;
    }
    html += `</h3>`;
    if (gununDersleri.length === 0) {
      html += `<p class="gun-bos">Ders yok</p>`;
    }
    sutun.innerHTML = html;

    for (let i = 0; i < gununDersleri.length; i++) {
      const ders = gununDersleri[i];
      // Programdaki derse tıklayınca sayfa aşağıdaki kartına kayar (#ders-5 gibi).
      const link = document.createElement("a");
      link.className = "program-ders " + renkBul(ders);
      link.href = "#ders-" + ders.id;
      link.innerHTML = `
        <span class="program-saat"><i class="nokta"></i>${ders.saat}</span>
        <span class="program-ad"></span>
        <span class="program-bilgi"></span>
      `;
      link.querySelector(".program-ad").textContent = ders.ad;
      // filter(Boolean) boş yazıları atar (derslik girilmediyse)
      link.querySelector(".program-bilgi").textContent = [ders.kod, ders.derslik].filter(Boolean).join(" · ");
      sutun.appendChild(link);
    }

    program.appendChild(sutun);
  }

  bugunuBasaAl();
}

// Telefonda program yana kayar; bugünün sütunu başta görünsün.
function bugunuBasaAl() {
  const program = document.getElementById("program");
  const bugunSutunu = program.querySelector(".bugun");
  if (bugunSutunu !== null) {
    program.scrollLeft = bugunSutunu.offsetLeft; // offsetLeft: sütunun programın solundan uzaklığı
  }
}

// Font geç yüklenince veya ekran döndürülünce sütun genişlikleri değişir, bugünü yeniden başa al.
document.fonts.ready.then(bugunuBasaAl);
window.addEventListener("resize", bugunuBasaAl);


// ---------- 4. Ders kartları (arama, filtre, sıralama) ----------

function kartlariGoster() {
  // Arama kutusuna yazılanı küçük harfe çevir. "tr" yazınca İ ve I harfleri Türkçeye göre çevrilir.
  const aranan = document.getElementById("arama").value.trim().toLocaleLowerCase("tr");
  const filtre = document.getElementById("durum-filtresi").value; // hepsi, yesil, sari, kirmizi
  const siralama = document.getElementById("siralama").value;     // eklenme, kalan, ad, gun

  // Aramaya ve filtreye uyan dersler.
  const gosterilecekler = [];
  for (let i = 0; i < dersler.length; i++) {
    const ders = dersler[i];
    // Ders adı, kodu ve hocanın adı tek yazıda birleştirilir, arama bu yazının içinde yapılır.
    const yazi = (ders.ad + " " + ders.kod + " " + ders.hoca).toLocaleLowerCase("tr");
    const aramayaUyuyor = yazi.includes(aranan);
    const filtreyeUyuyor = filtre === "hepsi" || filtre === renkBul(ders);
    if (aramayaUyuyor && filtreyeUyuyor) {
      gosterilecekler.push(ders);
    }
  }

  // Sıralama sadece ekrandaki düzeni değiştirir, kaydedilen liste aynı kalır.
  // sort, C#'taki Sort gibi: sonuç eksiyse a öne, artıysa b öne geçer.
  if (siralama === "kalan") {
    gosterilecekler.sort(function (a, b) {
      return (a.hak - a.gelmedigim) - (b.hak - b.gelmedigim);
    });
  } else if (siralama === "ad") {
    gosterilecekler.sort(function (a, b) {
      return a.ad.localeCompare(b.ad, "tr");
    });
  } else if (siralama === "gun") {
    gosterilecekler.sort(function (a, b) {
      // Önce günün haftadaki sırası, gün aynıysa saat karşılaştırılır.
      const gunFarki = GUNLER.indexOf(a.gun) - GUNLER.indexOf(b.gun);
      if (gunFarki !== 0) {
        return gunFarki;
      }
      return a.saat.localeCompare(b.saat);
    });
  }

  const liste = document.getElementById("ders-listesi");
  liste.innerHTML = "";
  for (let i = 0; i < gosterilecekler.length; i++) {
    liste.appendChild(kartOlustur(gosterilecekler[i]));
  }

  document.getElementById("sonuc-yok").hidden = dersler.length === 0 || gosterilecekler.length > 0;
}

// Tek bir dersin kartını hazırlar.
function kartOlustur(ders) {
  const kalan = ders.hak - ders.gelmedigim;
  const renk = renkBul(ders);

  let kalanYazi = "hafta hakkın kaldı";
  if (kalan === 0) {
    kalanYazi = "hakkın bitti";
  } else if (kalan < 0) {
    kalanYazi = (-kalan) + " hafta aştın";
  }

  const kart = document.createElement("li");
  kart.className = "kart " + renk;
  kart.id = "ders-" + ders.id; // Programdaki ve bugün listesindeki linkler buraya gelir

  // ${...} kısımları, C#'taki $"...{degisken}..." yazımıyla aynı işi yapar.
  kart.innerHTML = `
    <div class="kart-bant">
      <span class="bant-bilgi"></span>
      <span class="bant-no">${noYaz(ders.id)}</span>
    </div>
    <div class="kart-govde">
      <div class="kart-baslik">
        <h3 class="ders-adi"></h3>
        <p class="hoca"></p>
      </div>
      <p class="kalan">
        <span class="kalan-sayi">${Math.max(kalan, 0)}</span>
        <span class="kalan-yazi">${kalanYazi}</span>
      </p>
    </div>
    <div class="kart-alt">
      <span class="delikler" role="img" aria-label="${delikAciklamasi(ders)}">${delikleriYaz(ders, ders.id === sonDelinen)}</span>
      <div class="sayac">
        <button class="kucuk-buton" type="button" onclick="azalt(${ders.id})" aria-label="Son devamsızlığı sil">
          <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>
        </button>
        <button class="kucuk-buton" type="button" onclick="artir(${ders.id})" aria-label="Bugün için devamsızlık ekle">
          <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
    </div>
    <details class="gecmis" ontoggle="gecmisAcKapa(${ders.id}, this.open)">
      <summary>Devamsızlık geçmişi <span class="gecmis-sayi">${ders.gelmedigim}</span></summary>
      <ol class="gecmis-listesi"></ol>
    </details>
  `;

  // Kullanıcının yazdığı bilgiler textContent ile yazılır, içine HTML kodu yazılsa bile düz yazı görünür.
  kart.querySelector(".bant-bilgi").textContent = bilgiSatiri(ders) || "Ders bilgisi girilmedi";
  kart.querySelector(".ders-adi").textContent = ders.ad;
  kart.querySelector(".hoca").textContent = ders.hoca;

  // Geçmiş listesi: tarihi olan devamsızlıklar, tarihi girilmemiş olanlar (panelden sayı yazılınca).
  const gecmisListesi = kart.querySelector(".gecmis-listesi");
  for (let k = 0; k < ders.gelmedigim; k++) {
    const madde = document.createElement("li");
    if (k < ders.gecmis.length) {
      madde.textContent = gunYaz(ders.gecmis[k]);
    } else {
      madde.textContent = "Tarihi girilmemiş";
      madde.className = "tarihsiz";
    }
    gecmisListesi.appendChild(madde);
  }
  if (ders.gelmedigim === 0) {
    gecmisListesi.outerHTML = `<p class="gecmis-bos">Bu derse hiç devamsızlık yapmadın.</p>`;
  }

  // Bu dersin geçmişi önceden açıktıysa açık çiz.
  if (acikGecmisler.includes(ders.id)) {
    kart.querySelector(".gecmis").open = true;
  }

  return kart;
}

// Geçmiş açılıp kapanınca hangi derslerin açık olduğunu not eder.
function gecmisAcKapa(id, acik) {
  if (acik && !acikGecmisler.includes(id)) {
    acikGecmisler.push(id);
  } else if (!acik) {
    acikGecmisler = acikGecmisler.filter(function (x) {
      return x !== id;
    });
  }
}


// ---------- + ve − butonları ----------

// + butonu: bir devamsızlık ekler, bugünün tarihini geçmişe yazar.
function artir(id) {
  const ders = dersBul(id);
  ders.gelmedigim++;
  ders.gecmis.push(bugununTarihi());
  sonDelinen = id;
  kaydetVeGoster();
  duyur(ders);
}

// − butonu: son devamsızlığı siler. 0'ın altına inmez.
function azalt(id) {
  const ders = dersBul(id);
  if (ders.gelmedigim > 0) {
    ders.gelmedigim--;
    // Geçmişte sayıdan fazla tarih kaldıysa sonuncusu silinir.
    if (ders.gecmis.length > ders.gelmedigim) {
      ders.gecmis.pop(); // pop, listenin son elemanını siler
    }
  }
  kaydetVeGoster();
  duyur(ders);
}

// Ekran okuyucuya dersin yeni durumunu söyler.
function duyur(ders) {
  const kalan = ders.hak - ders.gelmedigim;
  let yazi = ders.ad + ": ";
  if (kalan > 0) {
    yazi += kalan + " hafta hakkın kaldı.";
  } else {
    yazi += "devamsızlık hakkın bitti.";
  }
  document.getElementById("duyuru").textContent = yazi;
}


// ---------- Örnek veri ve başlangıç ----------

// Karşılamadaki "Örnek derslerle dene" butonu
function ornekVeriYukle() {
  dersler = ornekDersleriYukle();
  hepsiniGoster();
}

// Yönetim paneli başka bir sekmede açıksa ve orada ders eklenir, düzenlenir veya silinirse
// tarayıcı bu sayfaya "storage" olayı gönderir. Dersleri yeniden okuyup sayfayı güncelliyoruz.
window.addEventListener("storage", function (olay) {
  if (olay.key === DERS_ANAHTARI) {
    dersler = dersleriOku();
    hepsiniGoster();
  }
});

// Sayfa açılınca her şeyi çiz.
hepsiniGoster();
