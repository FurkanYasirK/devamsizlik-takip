// Devamsızlık Takip
// Dersler bir listede durur. Liste her değiştiğinde kaydedilir ve kartlar baştan çizilir.

// Dersleri tutan liste. Her dersin 3 alanı var: ad, hak, gelmedigim
let dersler = [];

// Sayfa açılınca daha önce kaydedilmiş dersleri tarayıcıdan oku.
const kayit = localStorage.getItem("devamsizlik-dersler");
if (kayit !== null) {
  dersler = JSON.parse(kayit);
}

// Listeyi kaydeder ve ekrandaki kartları baştan çizer.
function kaydetVeGoster() {
  localStorage.setItem("devamsizlik-dersler", JSON.stringify(dersler));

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
    const ad = dersler[i].ad.toLocaleLowerCase("tr");
    // includes, C#'taki Contains gibi: aranan yazı ders adının içinde geçiyor mu?
    const aramayaUyuyor = ad.includes(aranan);
    // "hepsi" seçiliyse her ders uyar, değilse sadece rengi seçilen durumla aynı olan ders.
    const filtreyeUyuyor = filtre === "hepsi" || filtre === renkBul(dersler[i]);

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

  // Hiç ders yoksa "Henüz ders eklemedin" yazısı görünür, arama kutusu gizlenir.
  document.getElementById("bos-mesaj").hidden = dersler.length > 0;
  document.getElementById("arac-cubugu").hidden = dersler.length === 0;

  // Ders var ama aramaya veya filtreye uyan yoksa "uyan ders yok" yazısı görünür.
  document.getElementById("sonuc-yok").hidden = dersler.length === 0 || gosterilecekler.length > 0;
}

// Dersin kalan hakkına göre rengini bulur.
// Renk adı, style.css'teki .yesil .sari .kirmizi sınıflarıdır. Filtre de bu adları kullanır.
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

// Tek bir dersin kartını hazırlar. i: dersin listedeki sırası
function kartOlustur(i) {
  const ders = dersler[i];
  const kalan = ders.hak - ders.gelmedigim;

  const renk = renkBul(ders);
  let durum;
  if (renk === "yesil") {
    durum = "Güvende";
  } else if (renk === "sari") {
    durum = "Son hak";
  } else {
    durum = "Hak bitti";
  }

  // ${...} kısımları, C#'taki $"...{degisken}..." yazımıyla aynı işi yapar.
  const kart = document.createElement("li");
  kart.className = "kart " + renk;
  kart.innerHTML = `
    <div class="kart-ust">
      <h3 class="ders-adi"></h3>
      <span class="durum">${durum}</span>
    </div>
    <p class="kalan">
      <span class="kalan-sayi">${Math.max(kalan, 0)}</span>
      <span class="kalan-yazi">hafta hakkın kaldı</span>
    </p>
    <div class="kart-alt">
      <div class="sayac">
        <button class="kucuk-buton" onclick="azalt(${i})" aria-label="Bir hafta azalt">−</button>
        <span class="gelmedigim">Gelmediğim: ${ders.gelmedigim} / ${ders.hak}</span>
        <button class="kucuk-buton" onclick="artir(${i})" aria-label="Bir hafta artır">+</button>
      </div>
      <button class="sil-buton" onclick="sil(${i})">Sil</button>
    </div>
  `;

  // Ders adı textContent ile yazılır, içine HTML kodu yazılsa bile düz yazı olarak görünür.
  kart.querySelector(".ders-adi").textContent = ders.ad;

  return kart;
}

// Formdaki "Ders ekle" butonu
function dersEkle(olay) {
  olay.preventDefault(); // Formun sayfayı yenilemesini engeller

  dersler.push({
    ad: document.getElementById("ders-adi").value,
    hak: Number(document.getElementById("ders-hakki").value),
    gelmedigim: 0,
  });

  document.getElementById("ders-formu").reset(); // Formu temizler
  kaydetVeGoster();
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

// Son silinen ders ve listedeki yeri. "Geri al" basılırsa ders bu yere geri konur.
let silinenDers = null;
let silinenSira = 0;
let bildirimSayaci = null; // Bildirimi birkaç saniye sonra kapatan zamanlayıcı

// Sil butonu. Dersi hemen siler, ekranın altında "Geri al" bildirimi gösterir.
function sil(i) {
  silinenDers = dersler[i];
  silinenSira = i;
  dersler.splice(i, 1); // Listeden i. dersi siler, C#'taki RemoveAt gibi
  kaydetVeGoster();

  document.getElementById("bildirim-yazi").textContent = silinenDers.ad + " silindi.";
  document.getElementById("bildirim").hidden = false;

  // 6 saniye sonra bildirimi kapat. Üst üste silinirse önceki sayaç iptal edilir, süre baştan başlar.
  clearTimeout(bildirimSayaci);
  bildirimSayaci = setTimeout(bildirimiKapat, 6000);
}

// Bildirimdeki "Geri al" butonu. Silinen dersi eski yerine koyar.
function geriAl() {
  dersler.splice(silinenSira, 0, silinenDers); // silinenSira'ya ekler, C#'taki Insert gibi
  bildirimiKapat();
  kaydetVeGoster();
}

// Bildirimi gizler. Süre dolunca ders artık geri alınamaz.
function bildirimiKapat() {
  clearTimeout(bildirimSayaci);
  document.getElementById("bildirim").hidden = true;
  silinenDers = null;
}

// Sayfa açılınca kartları ekrana çiz.
kaydetVeGoster();
