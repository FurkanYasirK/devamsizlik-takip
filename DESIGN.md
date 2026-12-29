---
name: Devamsızlık Takip
description: Her ders bir kampüs kartı; devamsızlık hakkı kartın altındaki deliklerle okunur.
colors:
  lacivert: "#1F2A5A"
  lacivert-acik: "#2C3A75"
  bant: "#1F2A5A"
  bant-yazi: "#FFFFFF"
  bant-ikincil: "#B9C2E6"
  odak: "#3D5BD9"
  yesil: "#1E7B4A"
  yesil-zemin: "#E3F1E9"
  sari: "#9A6200"
  sari-zemin: "#FBF0D9"
  kirmizi: "#B42F25"
  kirmizi-zemin: "#FBE5E2"
  zemin: "#EEF0F4"
  yuzey: "#FFFFFF"
  yuzey-2: "#F6F7FA"
  cizgi: "#DDE1EA"
  cizgi-koyu: "#C5CBD9"
  metin: "#1A1F36"
  ikincil: "#535B7A"
  delik-kenar: "#848DA8"
  koyu-zemin: "#0D1230"
  koyu-yuzey: "#161E44"
  koyu-yuzey-2: "#1B2450"
  koyu-cizgi: "#2A3566"
  koyu-metin: "#E8EBF7"
  koyu-ikincil: "#A5AED3"
  koyu-bant: "#2B3884"
  koyu-odak: "#9DB0FF"
  koyu-yesil: "#5FD39B"
  koyu-sari: "#F0BE5C"
  koyu-kirmizi: "#FF8A7E"
typography:
  display:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 6vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  numeral:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\", \"cv11\""
  headline:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"tnum\", \"cv11\""
  body-small:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
  label:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.06em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  sayac: "10px"
  lg: "12px"
  kart: "14px"
  tam: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "32px"
  4xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.lacivert}"
    textColor: "{colors.bant-yazi}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.lacivert-acik}"
  button-secondary:
    backgroundColor: "{colors.yuzey}"
    textColor: "{colors.metin}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.yuzey-2}"
  button-danger:
    backgroundColor: "{colors.kirmizi}"
    textColor: "{colors.bant-yazi}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-counter:
    backgroundColor: "{colors.yuzey}"
    textColor: "{colors.metin}"
    rounded: "{rounded.sayac}"
    size: "44px"
  input:
    backgroundColor: "{colors.yuzey}"
    textColor: "{colors.metin}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "44px"
  card:
    backgroundColor: "{colors.yuzey}"
    textColor: "{colors.metin}"
    rounded: "{rounded.kart}"
  card-band:
    backgroundColor: "{colors.bant}"
    textColor: "{colors.bant-yazi}"
    typography: "{typography.label}"
    padding: "9px 16px"
  status-tag-safe:
    backgroundColor: "{colors.yesil-zemin}"
    textColor: "{colors.yesil}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "3px 10px"
  status-tag-last:
    backgroundColor: "{colors.sari-zemin}"
    textColor: "{colors.sari}"
    rounded: "{rounded.sm}"
    padding: "3px 10px"
  status-tag-over:
    backgroundColor: "{colors.kirmizi-zemin}"
    textColor: "{colors.kirmizi}"
    rounded: "{rounded.sm}"
    padding: "3px 10px"
  punch-hole:
    backgroundColor: "{colors.yesil}"
    rounded: "{rounded.tam}"
    size: "22px"
  punch-hole-used:
    backgroundColor: "{colors.zemin}"
    rounded: "{rounded.tam}"
    size: "22px"
  nav-link:
    textColor: "{colors.bant-yazi}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "44px"
  nav-link-active:
    backgroundColor: "{colors.yuzey}"
    textColor: "{colors.lacivert}"
  table-header:
    backgroundColor: "{colors.bant}"
    textColor: "{colors.bant-yazi}"
    typography: "{typography.label}"
    padding: "11px 12px"
---

# Design System: Devamsızlık Takip

## Overview

**Creative North Star: "Kampüs Kartı"**

Her ders, öğrenci kimlik kartı ile yemekhane delgi kartının karışımı bir karttır. Kartın üstünde lacivert bir bant (ders kodu, gün-saat, derslik ve "No. 005" katalog numarası), gövdesinde ders adı, hoca ve büyük yazılmış kalan hak, altında ise devamsızlık hakları kadar delik vardır. Her gelmediğin hafta bir delik delinir; delik dolu renkten zemin rengine döner. Bütün sistem bu tek nesneden türer: panelin istatistik kartları, liste kartları, tablo başlığı ve onay penceresi de aynı lacivert bantla başlar.

Renk iki işe ayrılmıştır. Lacivert kurum rengidir ve sadece kabukta (ana sayfa üst çubuğu, panel sol menüsü) ve bantlarda bulunur. Yeşil, amber ve kırmızı ise yalnızca durum anlatır: hak duruyor, son hak, hak bitti. Zemin soğuk açık gri, kart stoğu beyazdır; koyu temada zemin gece laciverti, kart koyu lacivert-gri, bant bir ton açık lacivert olur.

Yoğunluk orta-yüksektir: telefonda ders arasında bir bakışta okunacak kadar sıkı, ama 44 px dokunma alanlarından taviz vermeyen bir düzen. Tek yazı ailesi Inter'dir ve bütün rakamlar tablo rakamı olarak hizalı durur.

**Key Characteristics:**
- Lacivert bantlı, 14 px köşeli, beyaz stoklu kartlar
- Devamsızlık hakkı = delik sırası; delme animasyonu tek imza hareketi
- Renk sadece durum için; lacivert sadece kabuk ve bant için
- Tek yüz Inter, tablo rakamları, büyük harf aralıklı küçük etiketler
- Açık ve koyu tema aynı rol adlarıyla (`data-tema="koyu"`)

## Colors

Soğuk gri zemin üzerinde beyaz kart stoğu, kurum laciverti ve üç durum rengi; başka vurgu rengi yoktur.

### Primary
- **Kurum Laciverti** (`--lacivert`): Ana sayfa üst çubuğu, panel sol menüsü, ana buton ve metin seçimi. Üstündeki hover tonu **Açık Lacivert** (`--lacivert-acik`).
- **Bant Laciverti** (`--bant`): Kart bandı, istatistik ve liste kartı başlığı, tablo başlığı, onay penceresi başlığı, programda bugünün sütunu. Açık temada kurum laciverti ile aynı, koyu temada bir ton açık. Bant üstü yazı beyaz (`--bant-yazi`), ikincil bilgi soluk mavi (`--bant-ikincil`).
- **Odak Mavisi** (`--odak`): Yalnızca klavye odak çizgisi, imleç rengi ve hedeflenen kartın çerçevesi. Dekor olarak kullanılmaz.

### Secondary (durum renkleri)
- **Güvende Yeşili** (`--yesil`, zemini `--yesil-zemin`): Hakkı rahat olan ders; ayrıca başarılı işlem mesajı.
- **Son Hak Amberi** (`--sari`, zemini `--sari-zemin`): Tek hakkı kalan ders.
- **Hak Bitti Kırmızısı** (`--kirmizi`, zemini `--kirmizi-zemin`): Hakkı biten ders, silme işlemi, zorunlu alan yıldızı, form hatası.

Durum rengi bileşene doğrudan yazılmaz: kart, satır veya etikete `.yesil` / `.sari` / `.kirmizi` sınıfı verilir, bileşen `--durum` ve `--durum-zemin` değişkenlerini okur.

### Neutral
- **Soğuk Zemin** (`--zemin`): Sayfa arka planı ve delinmiş deliğin içi.
- **Kart Stoğu** (`--yuzey`) ve **İkinci Yüzey** (`--yuzey-2`): Kart, form, tablo; hover ve program dersi kutuları.
- **Çizgi** (`--cizgi`) ve **Koyu Çizgi** (`--cizgi-koyu`): Kart kenarı ve satır ayracı; form alanı ve ikinci buton kenarı.
- **Metin** (`--metin`) ve **İkincil Metin** (`--ikincil`): Ana yazı; hoca adı, tarih, alan etiketi, açıklama.
- **Delik Kenarı** (`--delik-kenar`): Delinmiş deliğin 1 px halkası; beyaz karta karşı en az 3:1 kontrast için seçildi.

### Named Rules
**The Lacivert Kabuk Rule.** Lacivert sadece kabukta (üst çubuk, sol menü), bantlarda ve ana butonda görünür. İçerik alanında lacivert yüzey açılmaz.

**The Renk Durumdur Rule.** Yeşil, amber ve kırmızı yalnızca bir dersin hak durumunu (ve kırmızı için silme/hata) anlatır. Süs veya kategori rengi olarak kullanılmaz.

**The Aynı Rol İki Tema Rule.** Koyu tema yeni bileşen getirmez; aynı değişken adları `[data-tema="koyu"]` içinde yeniden tanımlanır.

## Typography

**Display Font:** Inter (Segoe UI, system-ui yedekli)
**Body Font:** Inter
**Label/Mono Font:** Inter (ayrı yüz yok)

**Character:** Tek yüz, ağırlık farkıyla hiyerarşi kurar: sayılar ve başlıklar 800, gövde 400, etiketler büyük harf ve aralıklı. Inter öğrencinin açık isteğidir ve sistemin sabit parçasıdır. Gövdede `"tnum", "cv11"` açıktır, böylece bütün sayılar alt alta hizalı durur.

### Hierarchy
- **Display** (800, clamp(1.75rem, 6vw, 2.5rem), 1.15): Sadece hiç ders yokken açılan karşılama başlığı.
- **Numeral** (800, 2.75rem, 1, -0.04em): Kartta kalan hak sayısı, durum renginde. Paneldeki istatistik sayısı aynı karakterde 2.5rem (telefonda 2rem); üst çubuk özet sayıları 1.75rem (telefonda 1.5rem).
- **Headline** (800, 1.75rem, -0.03em): Panel görünüm başlığı ("Genel bakış", "Dersler").
- **Title** (700, 1.125rem, 1.3, -0.01em): Ders adı ve ana sayfa bölüm başlıkları; panelde bölüm başlığı 1.0625rem.
- **Body** (400, 1rem, 1.55): Genel metin. Alt bilgi 72ch ile sınırlı.
- **Body small** (400, 0.8125rem–0.875rem): Hoca, tarih, derslik, liste bilgisi; ikincil metin renginde.
- **Button** (600, 0.9375rem): Bütün butonlar; küçük butonlar 0.875rem.
- **Label** (600–700, 0.75rem, 0.06em, BÜYÜK HARF): Kart bandı, tablo başlığı, istatistik etiketi, form alanı etiketi, özet etiketi, durum etiketi (0.05em).

### Named Rules
**The Tablo Rakamı Rule.** Sayı gösteren her yer tablo rakamıyla yazılır; kalan hak her zaman kartın en büyük yazısıdır.

**The Kimlik Kartı Etiketi Rule.** Büyük harfli aralıklı etiket yalnızca veri taşır: alan adı, bant bilgisi, sütun adı, durum. Bir başlığın üstüne süs etiketi olarak konmaz.

## Layout

Ana sayfa tek sütunlu, en fazla 1120 px genişlikte ortalanır (kenar boşluğu 20 px, telefonda 16 px). Sıra: lacivert üst çubuk ve özet sayılar, "Bugün" listesi, yana kayan haftalık program (her gün en az 168 px sütun, telefonda %78 genişlikte ve scroll-snap ile), arama/filtre/sıralama satırı (1fr 160px 190px; telefonda arama tam satır, diğer ikisi yan yana), ders kartı ızgarası (`auto-fill, minmax(min(330px, 100%), 1fr)`, 16 px aralık).

Panel iki sütunludur: 248 px yapışkan lacivert sol menü ve en fazla 1180 px içerik (32 px iç boşluk). İstatistikler `repeat(3, 1fr) 1.6fr` (1100 px altında dağılım kartı alt satıra iner, 560 px altında 2 sütun). Son eklenenler ve sınıra en yakın dersler yan yana iki kart; 860 px altında menü üste geçer, linkler yan yana dizilir ve kartlar alt alta iner. Tablo kendi kutusunda yana kayar, düzenle/sil sütunu sağa yapışık kalır. Form iki sütunlu, en fazla 760 px; telefonda tek sütun.

Boşluk ritmi 4'ün katlarıdır: 4, 8, 12, 16, 20, 24, 32, 48 px. Bölümler arası 32 px (telefonda 28 px). Kesme noktaları: ana sayfa 600 px; panel 1400, 1100, 860, 560 px.

## Elevation & Depth

Derinlik çok hafif ve tek seviyelidir: kartlar, listeler, tablo kutusu ve form aynı yumuşak gölgeyi (`--golge`) ve 1 px çizgiyi taşır. Sert, kaydırılmış gölge yoktur. Gerçek derinlik delikte görülür: delinmiş delik içe gömük bir gölgeyle (`--delik-golge`) kartın içine oyulmuş gibi durur. Tek yüksek katman onay penceresidir; arkadaki sayfa lacivert bir perdeyle kararır.

### Shadow Vocabulary
- **Kart gölgesi** (`--golge`; açık: `0 1px 2px rgba(20,25,60,0.06), 0 6px 16px -8px rgba(20,25,60,0.12)`): Bütün kart ve kutularda, durağan.
- **Delik oyuğu** (`--delik-golge`; açık: `inset 0 2px 3px rgba(15,20,50,0.28)`): Sadece delinmiş delik.
- **Pencere gölgesi** (`0 24px 48px -12px rgba(10,14,40,0.45)`): Sadece onay penceresi.

### Named Rules
**The Tek Kat Rule.** Kart hover'da yükselmez; etkileşim renk değişimiyle (`--yuzey-2`, durum zemini) gösterilir. Gölge yalnızca delik ve pencere için farklılaşır.

## Shapes

Yumuşak ama kurumsal köşeler: kart, tablo kutusu, form ve pencere 14 px; program günü ve boş mesaj kutusu 12 px; sayaç butonları 10 px; buton, alan ve menü linki 8 px; durum etiketi ve küçük sayı rozeti 6 px; dağılım çubuğu 4 px. Delikler ve durum noktaları tam yuvarlaktır. Kartın lacivert bandı kartın kendi köşesiyle kırpılır (`overflow: hidden`), ayrı bir köşe almaz. Kenarlar her zaman 1 px; tek istisna hakkı aşan deliğin 2 px kırmızı halkasıdır.

## Components

### Buttons
Net ve sakin; dolgu yalnızca ana işte.
- **Shape:** 8 px köşe, en az 44 px yükseklik, 18 px yatay boşluk.
- **Primary:** Lacivert dolgu, beyaz yazı, 600 ağırlık. Koyu temada daha açık bir lacivert dolguya geçer.
- **Hover / Focus:** 160 ms ease-out renk geçişi; basınca 1 px aşağı iner. Odakta 2 px odak mavisi çizgi, 2 px uzaklıkta.
- **Secondary:** Beyaz yüzey, 1 px koyu çizgi; hover'da ikinci yüzey ve ikincil metin renginde kenar.
- **Danger:** Kırmızı dolgu, beyaz yazı; sadece onay penceresindeki "Sil".
- **Yazı butonu / tablo butonu:** Dolgusuz, altı çizili, 40 px yükseklik; tablodaki "Sil" kırmızı yazı ve hover'da kırmızı zemin.
- **Sayaç butonu (− / +):** 44 × 44 px kare, 10 px köşe, 1 px çizgi, ortada 20 px SVG çizgi ikonu.

### Chips
- **Durum etiketi:** Durum zemini üstünde durum rengi, 0.75rem, 700, büyük harf, 6 px köşe ("GÜVENDE", "SON HAK", "HAK BİTTİ").
- **Sayı rozeti:** Menüde ve geçmiş başlığında küçük sayı; 6 px köşe, yarı saydam beyaz veya ikinci yüzey zemin.

### Cards / Containers
- **Corner Style:** 14 px.
- **Background:** Kart stoğu (`--yuzey`), üstte lacivert bant.
- **Shadow Strategy:** Kart gölgesi (Elevation & Depth).
- **Border:** 1 px `--cizgi`.
- **Internal Padding:** Bant 9 px × 16 px; gövde 16 px; alt satır 12 px × 16 px. İstatistik kartında sayı 20 px içeriden.
- Ders kartı sırası: bant (KOD · GÜN SAAT · DERSLİK solda, "NO. 005" sağda), gövde (ad, hoca, sağda kalan hak), alt (delik sırası, − / +), açılır devamsızlık geçmişi.
- Hedeflenen kart (`:target`) 3 px odak mavisi çerçeve alır.

### Inputs / Fields
- **Style:** 44 px yükseklik, 1 px koyu çizgi, 8 px köşe, yüzey zemin; etiket üstte büyük harf aralıklı küçük yazı.
- **Focus:** Genel odak çizgisi (2 px odak mavisi). Hover'da kenar ikincil metin rengine koyulaşır.
- **Error:** `aria-invalid="true"` alan kırmızı kenar ve kırmızı zemin alır; altında kırmızı 0.8125rem hata satırı, boşken de yer ayırır, form zıplamaz. Zorunlu alan yıldızı kırmızı.

### Navigation
- **Ana sayfa:** Lacivert üst çubuk; solda 800 ağırlıklı marka, sağda 44 px tema ikon butonu ve "Yönetim paneli" linki; hover'da açık lacivert zemin. Altında özet sayılar; tıklanabilir olanlar yarı saydam beyaz alt çizgili.
- **Panel:** 248 px lacivert sol menü; linkler 44 px, 8 px köşe, açık lacivert hover. Açık bölüm beyaz zemin ve lacivert kalın yazıyla bir kart gibi öne çıkar. Menünün en altında tema butonu ve yarı saydam beyaz çerçeveli "Siteye dön". 860 px altında menü üste yatay dizilir.
- Lacivert zemin üstünde odak çizgisi beyazdır.

### Delik sırası (imza bileşen)
Her devamsızlık hakkı bir delik: 22 px daire (küçük sürüm 12 px, 5 px aralık; normal 8 px aralık). Dolu delik durum renginde; delinmiş delik zemin renginde, içe gömük gölge ve 1 px delik kenarı halkasıyla; hakkı aşan her devamsızlık için şeffaf, 2 px kırmızı halkalı ve kırmızı çarpılı delik eklenir. + basılınca yeni delik 520 ms `cubic-bezier(0.22, 1, 0.36, 1)` ile delinir (küçülür, durum zemini halkası yayılır, oyuğa döner). Hareket azaltma tercihinde animasyon ve geçişler kapanır. Ekran okuyucuya `role="img"` ve açıklayıcı `aria-label` ile okunur. Ana sayfa kartında, "Bugün" satırında, panel listelerinde ve tablonun devamsızlık sütununda aynı bileşen kullanılır.

### Asistan sohbeti
Ders kartıyla aynı kabuk: lacivert bant, 14 px köşe, kart stoğu. Öğrencinin sorusu sağda çerçeveli ve 600 ağırlıkta, asistanın cevabı solda ikinci yüzeyde (`--yuzey-2`), mesaj köşesi 12 px. Hata mesajı kırmızı durum renklerini kullanır. Hazır sorular küçük ikinci butondur (44 px yükseklik), "Sor" ana butondur.

### Haftalık program
Her gün 12 px köşeli bir sütun; başlık satırı çizgiyle ayrılır. Bugünün sütunu lacivert kenar ve lacivert başlık bandı alır. Ders kutuları ikinci yüzey zeminde, 8 px köşe; saat yanında 8 px durum noktası; hover'da durum zeminine döner.

### Onay penceresi
440 px genişlik, 14 px köşe, üstü lacivert bant başlık, altta sağa dayalı ikinci buton + tehlike butonu. Arka plan lacivert yarı saydam perdeyle kararır.

## Do's and Don'ts

### Do:
- **Do** her yeni kutuyu kampüs kartı gibi kur: 14 px köşe, 1 px `--cizgi`, `--golge`, üstte büyük harf etiketli lacivert bant.
- **Do** durumu `.yesil` / `.sari` / `.kirmizi` sınıfıyla ver ve bileşende `--durum` / `--durum-zemin` oku.
- **Do** devamsızlık hakkını her yerde delik sırasıyla göster; ayrı bir gösterim icat etme.
- **Do** her dersin yanında "No. 001" biçimli katalog numarasını taşı.
- **Do** bütün renkleri değişkenden al ki koyu tema kendiliğinden çalışsın.
- **Do** dokunma alanlarını en az 44 px tut (tablo içi yazı butonları 40 px).
- **Do** ikonları tek çizgi kalınlıklı (2 px) satır içi SVG olarak, `currentColor` ile çiz.

### Don't:
- **Don't** Inter dışında bir yazı ailesi ekleme.
- **Don't** durum renklerini süs, kategori veya marka rengi olarak kullanma.
- **Don't** devamsızlığı yüzde ilerleme çubuğuyla gösterme; hak delik sayısıdır.
- **Don't** içerik alanında büyük lacivert yüzeyler aç; lacivert kabuğa ve banda aittir.
- **Don't** kartlara hover'da yükselme gölgesi veya sert kaydırılmış gölge verme.
- **Don't** başlıkların üstüne büyük harfli süs etiketi koyma; büyük harf etiket sadece veri taşır.
