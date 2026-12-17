# Devamsızlık Takip

Üniversite öğrencileri derslerde kaç devamsızlık hakkı kaldığını takip edemiyor ve sınırı aşıp devamsızlıktan kalabiliyor. Bu uygulama her ders için kalan devamsızlık hakkını gösterir.

**Canlı site:** https://furkanyasirk.github.io/devamsizlik-takip/

## Özellikler

**Ana sayfa (`index.html`)**

- Her ders bir "kampüs kartı": lacivert bantta ders kodu, gün, saat, derslik ve ders numarası (No. 001), altında hoca ve kalan hak
- Devamsızlık hakkı kartın altındaki deliklerle gösterilir: her gelmediğin hafta bir delik delinir, hak aşılınca kırmızı çarpı çıkar
- + ve − butonları; + basınca o günün tarihi devamsızlık geçmişine yazılır
- Devamsızlık geçmişi: kartın altında açılıp kapanan tarih listesi
- Bugün bölümü: bugünün dersleri, ders arasında tek tuşla "Gelmedim" ve "Geri al"
- Haftalık program: günler sütun sütun, bugünün sütunu vurgulu, derse tıklayınca kartına gider
- Renkli durum: yeşil (2+ hak), amber (1 hak), kırmızı (hak bitti veya aşıldı)
- Arama (ders adı, kod, hoca), duruma göre filtre, sıralama (eklenme, az hak kalan, ad, gün ve saat)
- Açık / koyu tema, seçim kaydedilir
- Hiç ders yokken "Örnek derslerle dene" butonu

**Yönetim paneli (`admin.html`)**

- Sol tarafta dikey menü, tema düğmesi ve "Siteye dön" butonu
- Genel bakış: toplam ders, toplam devamsızlık, kalan toplam hak kartları, durum dağılımı çubuğu, son eklenen 5 ders, sınıra en yakın 5 ders
- Ders ekleme formu: ders adı, ders kodu, öğretim görevlisi, gün, saat, derslik, devamsızlık hakkı, gelmediğim hafta. Zorunlu alanlar boş bırakılırsa altında uyarı çıkar
- Dersler tablosu: her dersin benzersiz ID'si (No. 001), tabloda arama, her satırda Düzenle ve Sil (dar ekranda bu sütun sağa yapışık kalır)
- Düzenle: dersin bilgileri forma gelir, kaydedilince tablo ve ana sayfa güncellenir
- Sil: önce onay penceresi açılır, onaylanırsa ders panelden ve ana sayfadan kalkar
- Örnek veri yükle: kayıtlı dersler varsa önce onay sorulur

Veriler localStorage'da saklandığı için sayfa yenilense de kalır. İki sayfa aynı kaydı kullanır. Panel ve ana sayfa iki ayrı sekmede açıksa bir taraftaki değişiklik diğerine yenilemeden yansır.

Örnek verideki dersler ve hoca adları uydurmadır, sadece deneme içindir.

## Devamsızlık kuralı

%70 devam zorunluluğu olan 14 haftalık bir derste 14 × 0,30 = 4,2 olduğu için 4 hafta gelmeme hakkı vardır. Kural hafta cinsinden olduğu için hesaplama saat yerine hafta üzerinden yapılır. Okulun kuralı farklıysa ders eklerken hak değiştirilebilir.

## Çalıştırma

Kurulum gerekmez. `index.html` dosyasını tarayıcıda açmak yeterlidir. Yönetim paneline sağ üstteki "Yönetim paneli" linkinden veya `admin.html` ile girilir.

## Teknolojiler

- **HTML:** ana sayfa (`index.html`) ve yönetim paneli (`admin.html`)
- **CSS:** ortak görünüm, açık/koyu tema renkleri (`style.css`), panele özel düzen (`admin.css`)
- **JavaScript:** ortak veri fonksiyonları ve örnek veri (`veri.js`), tema (`tema.js`), ana sayfa (`app.js`), yönetim paneli (`admin.js`)
- **Font:** Inter (Google Fonts)

Tasarım kararları `PRODUCT.md` ve `DESIGN.md` dosyalarında yazılıdır.

Backend ve üyelik yoktur. Veriler yalnızca kullanılan tarayıcıda durur, başka cihazda görünmez.

## Proje süreci

- Yapılan işler ve sonraki fikirler [Issues](../../issues) sayfasında takip edilir.
- Yapay zekâ kullanımı [AI_LOG.md](AI_LOG.md) dosyasında kayıtlıdır.
