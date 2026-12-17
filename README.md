# Devamsızlık Takip

Üniversite öğrencileri derslerde kaç devamsızlık hakkı kaldığını takip edemiyor ve sınırı aşıp devamsızlıktan kalabiliyor. Bu uygulama her ders için kalan devamsızlık hakkını gösterir.

**Canlı site:** https://furkanyasirk.github.io/devamsizlik-takip/

## Özellikler

**Ana sayfa (`index.html`)**

- Ders kartları: ders adı, kodu, günü, saati, dersliği, öğretim görevlisi ve kalan hak
- Gelinmeyen haftayı işlemek ve yanlış girişi düzeltmek için + ve − butonları
- Renkli durum: yeşil (2+ hak), sarı (1 hak), kırmızı (hak bitti veya aşıldı)
- Ders adı, kodu veya hocaya göre arama, duruma göre filtreleme, sıralama

**Yönetim paneli (`admin.html`)**

- Sol tarafta dikey menü ve "Siteye dön" butonu
- Genel bakış: toplam ders, toplam devamsızlık ve durumlara göre ders sayısı kartları, son eklenen 5 ders
- Ders ekleme formu: ders adı, ders kodu, öğretim görevlisi, gün, saat, derslik, devamsızlık hakkı, gelmediğim hafta. Zorunlu alanlar boş bırakılırsa altında uyarı çıkar
- Dersler tablosu: her dersin benzersiz ID'si, tabloda arama, her satırda Düzenle ve Sil
- Düzenle: dersin bilgileri forma gelir, kaydedilince tablo ve ana sayfa güncellenir
- Sil: önce onay penceresi açılır, onaylanırsa ders panelden ve ana sayfadan kalkar

Veriler localStorage'da saklandığı için sayfa yenilense de kalır. İki sayfa aynı kaydı kullanır. Panel ve ana sayfa iki ayrı sekmede açıksa panelde yapılan değişiklik ana sayfaya yenilemeden yansır.

## Devamsızlık kuralı

%70 devam zorunluluğu olan 14 haftalık bir derste 14 × 0,30 = 4,2 olduğu için 4 hafta gelmeme hakkı vardır. Kural hafta cinsinden olduğu için hesaplama saat yerine hafta üzerinden yapılır. Okulun kuralı farklıysa ders eklerken hak değiştirilebilir.

## Çalıştırma

Kurulum gerekmez. `index.html` dosyasını tarayıcıda açmak yeterlidir. Yönetim paneline sağ üstteki "Yönetim paneli" linkinden veya `admin.html` ile girilir.

## Teknolojiler

- **HTML:** ana sayfa (`index.html`) ve yönetim paneli (`admin.html`)
- **CSS:** ortak görünüm (`style.css`), panele özel düzen (`admin.css`)
- **JavaScript:** iki sayfanın ortak veri fonksiyonları (`veri.js`), ana sayfa (`app.js`), yönetim paneli (`admin.js`)

Backend ve üyelik yoktur. Veriler yalnızca kullanılan tarayıcıda durur, başka cihazda görünmez.

## Proje süreci

- Yapılan işler ve sonraki fikirler [Issues](../../issues) sayfasında takip edilir.
- Yapay zekâ kullanımı [AI_LOG.md](AI_LOG.md) dosyasında kayıtlıdır.
