# Devamsızlık Takip

Üniversite öğrencileri derslerde kaç devamsızlık hakkı kaldığını takip edemiyor ve sınırı aşıp devamsızlıktan kalabiliyor. Bu uygulama her ders için kalan devamsızlık hakkını gösterir.

**Canlı site:** https://furkanyasirk.github.io/devamsizlik-takip/

## Yapay zekâ özelliği: Devamsızlık Asistanı

Ana sayfadaki "Asistana sor" bölümünde öğrenci sorusunu yazar, yapay zekâ kayıtlı derslerine bakıp Türkçe cevap verir. Örnek sorular: "En riskli dersim hangisi?", "Pazartesi gelmesem ne olur?", "Web Programlama dersine 2 hafta daha gelmesem?"

![Devamsızlık Asistanı örnek dersler hakkındaki soruları cevaplıyor](ekran-goruntuleri/asistan.png)

**Denemek için:** Siteyi aç, "Örnek derslerle dene" butonuna bas, hazır sorulardan birine tıkla.

**Nasıl çalışır:**

1. `asistan.js` her dersin kalan hakkını ve "1 hafta daha gelmezsen, 2 hafta daha gelmezsen" sonuçlarını hesaplar. Hesabı model yapmaz, çünkü testte yanlış hesapladığı görüldü.
2. Soru ve bu özet, Cloudflare'de çalışan ara sunucuya (`asistan-sunucu/worker.js`) gönderilir.
3. Ara sunucu soruyu Cloudflare Workers AI'daki Gemma 4 modeline sorar. Model hata verirse yedek modele (GLM 4.7 Flash) geçer.
4. Bazı mobil hatlar `workers.dev` adresini açmaz. Site o zaman kendiliğinden yedek yola geçer: Google Apps Script (`asistan-sunucu/google-yedek.gs`) soruyu aynı sunucuya iletir.
5. Cevap sohbet kutusunda görünür.

Kodda API anahtarı yoktur. Sunucu tarayıcıda sadece bu siteden gelen istekleri kabul eder ve kişi başına dakikada yaklaşık 15 soruya izin verir. Soru sorulduğunda ders adları, günler ve devamsızlık sayıları Cloudflare'e (yedek yolda Google üzerinden) gönderilir, hoca adları gönderilmez.

Yapay zekâ hata yapabilir. Kesin sayı için ders kartına bakılmalıdır.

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

Kurulum gerekmez. `index.html` dosyasını tarayıcıda açmak yeterlidir. Yapay zekâ asistanı canlı sitede veya `http://localhost:8000` adresinde çalışır (`python -m http.server 8000`), dosya doğrudan açılınca çalışmaz. Yönetim paneline sağ üstteki "Yönetim paneli" linkinden veya `admin.html` ile girilir.

## Teknolojiler

- **HTML:** ana sayfa (`index.html`) ve yönetim paneli (`admin.html`)
- **CSS:** ortak görünüm, açık/koyu tema renkleri (`style.css`), panele özel düzen (`admin.css`)
- **JavaScript:** ortak veri fonksiyonları ve örnek veri (`veri.js`), tema (`tema.js`), ana sayfa (`app.js`), yapay zekâ sohbeti (`asistan.js`), yönetim paneli (`admin.js`)
- **Yapay zekâ:** Cloudflare Workers ve Workers AI, yedek yol için Google Apps Script (`asistan-sunucu/`)
- **Font:** Inter (Google Fonts)

Tasarım kararları `PRODUCT.md` ve `DESIGN.md` dosyalarında yazılıdır.

Üyelik ve veritabanı yoktur. Dersler yalnızca kullanılan tarayıcıda durur, başka cihazda görünmez. Tek sunucu parçası, asistanın ara sunucusudur.

## Proje süreci

- Yapılan işler ve sonraki fikirler [Issues](../../issues) sayfasında takip edilir.
- Yapay zekâ kullanımı [AI_LOG.md](AI_LOG.md) dosyasında kayıtlıdır.
