// Devamsızlık Takip: ana sayfa
// Dersler yönetim panelinden eklenir, düzenlenir ve silinir. Bu sayfa dersleri kart olarak gösterir.
// Ortak fonksiyonlar (dersleriOku, dersleriKaydet, renkBul, durumYazisi) veri.js dosyasındadır.

// Dersleri tutan liste. Sayfa açılınca kayıtlı dersler okunur.
let dersler = dersleriOku();

// Listeyi kaydeder ve kartları baştan çizer. + ve − butonlarından sonra çağrılır.
function kaydetVeGoster() {
  dersleriKaydet(dersler);
  goster();
}

// Arama, filtre ve sıralamaya göre kartları ekrana çizer.
function goster() {
  // Arama kutusuna yazılanı küçük harfe çevir. "tr" yazınca İ ve I harfleri Türkçeye göre çevrilir.
  const aranan = document.getElementById("arama").value.trim().toLocaleLowerCase("tr");

  // Durum kutusunda seçilen değer: hepsi, yesil, sari veya kirmizi
  const filtre = document.getElementById("durum-filtresi").value;

  // Sırala kutusunda seçilen değer: eklenme, kalan veya ad
  const siralama = document.getElementById("siralama").value;

  // Ekranda gösterilecek derslerin listedeki sıra numaraları.
  // Butonlar dersi bu numarayla bulduğu için dersin kendisini değil numarasını tutuyoruz.
  const gosterilecekler = [];
  for (let i = 0; i < dersler.length; i++) {
    const ders = dersler[i];
    // Ders adı, kodu ve hocanın adı tek yazıda birleştirilir, arama bu yazının içinde yapılır.
    const yazi = (ders.ad + " " + ders.kod + " " + ders.hoca).toLocaleLowerCase("tr");
    // includes, C#'taki Contains gibi: aranan yazı bu yazının içinde geçiyor mu?
    const aramayaUyuyor = yazi.includes(aranan);
    // "hepsi" seçiliyse her ders uyar, değilse sadece rengi seçilen durumla aynı olan ders.
    const filtreyeUyuyor = filtre === "hepsi" || filtre === renkBul(ders);

    if (aramayaUyuyor && filtreyeUyuyor) {
      gosterilecekler.push(i);
    }
  }

  // Sıralama sadece ekrandaki düzeni değiştirir, kaydedilen liste aynı kalır.
  // sort, C#'taki Sort gibi: sonuç eksiyse a öne, artıysa b öne geçer.
  if (siralama === "kalan") {
    gosterilecekler.sort(function (a, b) {
      const kalanA = dersler[a].hak - dersler[a].gelmedigim;
      const kalanB = dersler[b].hak - dersler[b].gelmedigim;
      return kalanA - kalanB;
    });
  } else if (siralama === "ad") {
    gosterilecekler.sort(function (a, b) {
      // localeCompare iki yazıyı alfabeye göre karşılaştırır, "tr" ile Ç Ğ İ Ö Ş Ü doğru yere gelir.
      return dersler[a].ad.localeCompare(dersler[b].ad, "tr");
    });
  }

  const liste = document.getElementById("ders-listesi");
  liste.innerHTML = "";
  for (let j = 0; j < gosterilecekler.length; j++) {
    liste.appendChild(kartOlustur(gosterilecekler[j]));
  }

  // Hiç ders yoksa "Henüz ders yok" yazısı görünür, arama kutusu gizlenir.
  document.getElementById("bos-mesaj").hidden = dersler.length > 0;
  document.getElementById("arac-cubugu").hidden = dersler.length === 0;

  // Ders var ama aramaya veya filtreye uyan yoksa "uyan ders yok" yazısı görünür.
  document.getElementById("sonuc-yok").hidden = dersler.length === 0 || gosterilecekler.length > 0;
}

// Tek bir dersin kartını hazırlar. i: dersin listedeki sırası
function kartOlustur(i) {
  const ders = dersler[i];
  const kalan = ders.hak - ders.gelmedigim;
  const renk = renkBul(ders);

  // ${...} kısımları, C#'taki $"...{degisken}..." yazımıyla aynı işi yapar.
  const kart = document.createElement("li");
  kart.className = "kart " + renk;
  kart.innerHTML = `
    <div class="kart-ust">
      <div>
        <h3 class="ders-adi"></h3>
        <p class="ders-bilgi"></p>
      </div>
      <span class="durum">${durumYazisi(renk)}</span>
    </div>
    <p class="kalan">
      <span class="kalan-sayi">${Math.max(kalan, 0)}</span>
      <span class="kalan-yazi">hafta hakkın kaldı</span>
    </p>
    <p class="hoca"></p>
    <div class="kart-alt">
      <div class="sayac">
        <button class="kucuk-buton" onclick="azalt(${i})" aria-label="Bir hafta azalt">−</button>
        <span class="gelmedigim">Gelmediğim: ${ders.gelmedigim} / ${ders.hak}</span>
        <button class="kucuk-buton" onclick="artir(${i})" aria-label="Bir hafta artır">+</button>
      </div>
    </div>
  `;

  // Kullanıcının yazdığı bilgiler textContent ile yazılır, içine HTML kodu yazılsa bile düz yazı olarak görünür.
  kart.querySelector(".ders-adi").textContent = ders.ad;
  kart.querySelector(".ders-bilgi").textContent = dersBilgisi(ders);
  kart.querySelector(".hoca").textContent = ders.hoca;

  return kart;
}

// "BİL201 · Pazartesi 09:00 · D-104" gibi bir satır hazırlar. Boş olan bilgiler atlanır.
function dersBilgisi(ders) {
  const parcalar = [];
  if (ders.kod !== "") {
    parcalar.push(ders.kod);
  }
  if (ders.gun !== "") {
    parcalar.push(ders.gun + " " + ders.saat);
  }
  if (ders.derslik !== "") {
    parcalar.push(ders.derslik);
  }
  // join, listedeki yazıları araya " · " koyarak birleştirir, C#'taki string.Join gibi.
  return parcalar.join(" · ");
}

// + butonu
function artir(i) {
  dersler[i].gelmedigim++;
  kaydetVeGoster();
}

// − butonu. 0'ın altına inmez.
function azalt(i) {
  if (dersler[i].gelmedigim > 0) {
    dersler[i].gelmedigim--;
  }
  kaydetVeGoster();
}

// Yönetim paneli başka bir sekmede açıksa ve orada ders eklenir, düzenlenir veya silinirse
// tarayıcı bu sayfaya "storage" olayı gönderir. Dersleri yeniden okuyup kartları güncelliyoruz.
window.addEventListener("storage", function (olay) {
  if (olay.key === DERS_ANAHTARI) {
    dersler = dersleriOku();
    goster();
  }
});

// Sayfa açılınca kartları ekrana çiz.
goster();
