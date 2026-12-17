---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["admin.html"]
---

# Devamsızlık Takip: ana sayfa ve yönetim paneli

Mode: Operate (both surfaces). Audience: university student on a phone between classes; same student manages courses in the panel on desktop. Teacher evaluates the CRUD checklist in admin.html.

Scope: index.html (öğrenci tarafı: haftalık program, ders kartları, + / −, geçmiş, arama/filtre/sıralama, koyu tema) and admin.html (genel bakış, form, tablo, onaylı silme, örnek veri, koyu tema). Constraints from PRODUCT.md: plain HTML/CSS/JS, student-level code, Turkish UI, Inter pinned by the user.

## Direction contract

THESIS: Her ders bir kampüs kartıdır ve devamsızlık hakkı kartın üstündeki deliklerdir; her gelmediğin hafta bir delik delinir. Reddedilen kategori varsayılanı: beyaz kart + mavi buton + yüzde ilerleme çubuğu.

OWN-WORLD: Lacivert kurum rengi (#1F2A5A) kabuğa (üst çubuk, panel menüsü) ve her kartın üst bandına aittir; zemin soğuk açık gri, kart stoğu beyaz. Renk başka yerde sadece durum anlatır: yeşil hak duruyor, amber son hak, kırmızı aşıldı. Inter tek yüz, bütün sayılar tablo rakamı; alan etiketleri küçük, büyük harf, aralıklı (kart üstündeki "BÖLÜMÜ:" gibi). Her ders "No. 003" katalog numarası taşır. Koyu temada zemin gece laciverti, kart koyu lacivert-gri, bant daha açık lacivert.

STORY: Öğrenci açar, üstte bugünün derslerini ve hangi dersin sınıra yaklaştığını görür; derse gelmediyse + ile bir delik deler; geçmişte hangi tarihlerde gelmediğini kartı açarak görür. Panelde dersleri ekler, düzenler, siler; değişiklik siteye yansır.

FIRST VIEWPORT: Telefonda lacivert üst çubuk: ad, tema düğmesi, Yönetim paneli; altında üç özet sayı (ders, son hakta, hakkı biten). Sonra "Bugün · Çarşamba" şeridi ve bugünün ders kartları, ardından haftalık program şeridi (Pzt–Cmt gün sekmeleri) ve diğer kartlar. Kart: lacivert bant (KOD · saat · derslik, sağda No.), gövdede ders adı, hoca, sağda büyük kalan hak, altta delik sırası ve − / + butonları.

FORM: Kampüs Kartı (öğrenci kimlik kartı + yemekhane delgi kartı), grounded list position 6 of 7. seed:58808b02426fe2d3
Signature move: hak delikleri; + butonu bir deliği "deler" (delik zemin rengine döner, kısa bir delme animasyonu), hak aşılınca kırmızı çarpılı halka eklenir. Raises: durum sabit hücrede işarettir (timetable); katalog numarası her yerde (saville); yoğun tablo rakamları (ikeda); lacivert sadece kabukta (monochrome); kart dokununca açılır, diğerleri kısa kalır (streaming).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
