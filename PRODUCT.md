# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Üniversite öğrencisi. Devamsızlık sınırını aşıp dersten kalmaktan korkuyor. Siteyi çoğunlukla telefonda, ders arasında ya da ders başlamadan açıyor ve "bu derse gelmezsem kaç hakkım kalır" diye bakıyor. Aynı öğrenci derslerini yönetim panelinden ekliyor, düzenliyor ve siliyor.

İkinci okuyucu: Web Proje Yönetimi dersinin hocası. Projeyi ödev olarak değerlendiriyor, kodun öğrenci tarafından açıklanabilmesini bekliyor.

## Product Purpose

Her ders için kalan devamsızlık hakkını göstermek. Başarı: öğrenci hiçbir dersten devamsızlık yüzünden kalmıyor, sınıra yaklaştığını önceden görüyor.

## Operating Context

- Ana sayfa (`index.html`): ders kartları, kalan hak, + / − ile gelinmeyen haftayı işleme, arama, durum filtresi, sıralama.
- Yapay zekâ asistanı (ana sayfa, `asistan.js`): kayıtlı dersler hakkında soru cevaplar. Sayıları kod hesaplar, model yorumlar.
- Yönetim paneli (`admin.html`): genel bakış (istatistik kartları, son eklenenler), ders ekleme/düzenleme formu, ID'li dersler tablosu ve arama, onaylı silme. Hocanın ödev listesindeki CRUD maddeleri bu sayfada gösterilir.
- Devamsızlık kuralı: %70 devam zorunluluğu, 14 haftalık derste 4 hafta hak (14 × 0,30 = 4,2). Hak her ders için değiştirilebilir.
- Süreç belgeleri: README.md, AI_LOG.md (öğrencinin kendi yazacağı kısımlar AI tarafından doldurulmaz), GitHub issue + branch + PR akışı.

## Capabilities and Constraints

- Sade HTML, CSS ve JavaScript. Framework ve build adımı yok. Tek sunucu parçası yapay zekâ asistanının Cloudflare Worker'ı (`asistan-sunucu/`).
- Veriler localStorage'da (`devamsizlik-dersler`, `devamsizlik-son-id`). İki sayfa `veri.js` üzerinden aynı kaydı kullanır. Eski kayıtlar kaybolmamalı.
- Kod öğrencinin seviyesinde kalmalı: for, if-else, düz fonksiyonlar, Türkçe değişken adları ve açıklamalar. Her satır hocaya açıklanabilmeli.
- Ders alanları: id, ad, kod, hoca, gun, saat, derslik, hak, gelmedigim, eklenme.
- Yayın: GitHub Pages (https://furkanyasirk.github.io/devamsizlik-takip/).
- Arayüz dili Türkçe.

## Brand Commitments

- Ad: "Devamsızlık Takip".
- Font: Inter (öğrencinin 2026-12-17 tarihli açık isteği).

## Evidence on Hand

Gerçek kullanıcı verisi, kullanıcı yorumu veya istatistik yok; bunlar uydurulmamalı. Örnek dersler sadece deneme verisi olarak ve öyle olduğu belli edilerek eklenebilir.

## Product Principles

1. Kalan hak her zaman ilk bakışta okunur; geri kalan her şey ondan sonra gelir.
2. Sınıra yaklaşan ders, güvende olan dersten açıkça ayrılır.
3. Panelde yapılan her değişiklik siteye hemen ve kayıpsız yansır.
4. Öğrenci kodu açıklayabildiği kadar karmaşık olur, fazlası olmaz.

## Accessibility & Inclusion

Türkçe karakterlerin doğru sıralanması ve büyük/küçük harf dönüşümü (`tr` yerel ayarı). Klavye ile kullanım, görünür odak, ekran okuyucu için `role="status"` bildirimleri ve en az 44 px dokunma alanları korunur.
