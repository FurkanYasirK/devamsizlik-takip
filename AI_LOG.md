# AI_LOG — Devamsızlık Takip Uygulaması

**Öğrenci:** Bilgisayar Programcılığı 2. sınıf
**Bildiğim diller:** HTML, CSS (orta), C# (orta), Java (başlangıç)
**Problem:** Üniversite öğrencileri derslerde kaç devamsızlık hakkı kaldığını takip edemiyor, sınırı aşıp devamsızlıktan kalıyor.
**Çözüm:** Her ders için kalan devamsızlık hakkını gösteren, verileri tarayıcıda (localStorage) saklayan basit bir web uygulaması.

---

## Tarih: 08.10.2026

**Amaç:** Proje fikrimi netleştirmek ve kapsamı MVP seviyesine daraltmak.

**AI'a Sorduğum:** Bağlam + Amaç + Sınırlar + Beklenen Çıktı formülüyle kendimi tanıttım. "Backend yok, veriler localStorage'da tutulsun, sadece HTML ve CSS kullanılsın. Önce kod yazma, fikrimi eleştir ve MVP özelliklerini öner." dedim.

**AI Önerisi:** Sınırlarımda bir çelişki olduğunu söyledi: localStorage bir JavaScript özelliği, sadece HTML ve CSS ile veri kaydetmek veya hesaplama yapmak mümkün değil. Az miktarda sade JavaScript eklememi önerdi ve C# ile benzerliklerini gösterdi. Ayrıca üyelik ve bildirim gibi özellikleri kapsam dışı bırakmamı, yanlış eklenen devamsızlık için geri alma butonu eklememi önerdi. Okulumun devamsızlık kuralını kendim kontrol etmemi istedi.

**Benim Eylemim:** Az miktarda JavaScript eklemeyi kabul ettim. Okulumun kuralını kontrol ettim: %70 devam zorunluluğu var, 14 haftalık derste 4 hafta gelmeme hakkı var (14 × 0,30 = 4,2 → 4). Kural hafta cinsinden olduğu için hesaplamayı saat yerine hafta üzerinden yapmaya karar verdik.

**Ne Öğrendim:** HTML sayfanın iskeletini, CSS görünümünü oluşturur; veri saklamak, hesaplama yapmak ve butonlara tepki vermek için JavaScript gerekir. localStorage'daki veriler sadece o tarayıcıda durur, başka cihazda görünmez. AI'a verdiğim sınırların kendi içinde tutarlı olması gerekiyor.

**MVP Özellikleri:**
1. Ders ekleme (ders adı + devamsızlık hakkı, varsayılan 4 hafta)
2. Ders kartı: gelmediğim hafta sayısı ve kalan hak
3. + / − butonları (yanlış eklemeyi düzeltmek için)
4. Renkli durum: yeşil (2+ hak), sarı (1 hak), kırmızı (hak bitti / aşıldı)
5. Ders silme
6. localStorage ile verilerin sayfa yenilense de kalması

**Tasarım Kararı:** Minimalist (sade, beyaz-gri zemin, gölge ve gradyan yok, renk sadece durum göstermek için). Sebep: CSS kısa olur ve her satırı açıklayabilirim.

**Sonraki Adım:** HTML iskeleti (ders ekleme formu + ders listesi alanı).

---

## Tarih: 05.11.2026

**Amaç:** Vize için belirlediğim probleme yönelik web sitesini tamamlamak, GitHub'da public olarak yayınlamak ve issue oluşturmak.

**AI'a Sorduğum:** "Yarın hocaya göstereceğiz, belirlediğimiz probleme yönelik web sitesini yapacağız, GitHub'a public olarak yayınlayacağız ve issue oluşturacağız." dedim.

**AI Önerisi:** Bu dosyadaki kararlara uyarak uygulamanın tamamını (HTML, CSS, JavaScript) AI yazdı. Her MVP özelliğini ayrı commit yaptı, her özellik için issue açtı, MVP sonrası fikirleri de açık issue olarak bıraktı. Uygulamayı tarayıcıda test etti: ders ekleme, + / −, renkli durum, sayfa yenileyince verinin kalması, silme ve telefon görünümü.

**Benim Eylemim:** Siteyi kendim denedim. HTML ve CSS'te anlamadığım yer yoktu ama app.js'yi anlamakta zorlandım, bu yüzden AI'dan daha düşük seviyede ve farklı bir şekilde yazmasını istedim. AI app.js'yi for döngüsü, if-else ve düz fonksiyonlarla yeniden yazdı, kart HTML'ini de index.html'den app.js'ye taşıdı. Sonra kodda fazla yazılmış yerlerin silinmesini istedim, AI gereksiz satırları sildi ve testi tekrarladı.

**Ne Öğrendim:** Bir kodu anlamadığımda AI'dan daha basit yazmasını isteyebileceğimi öğrendim. Uygulamadaki veriler `dersler` listesinde duruyor. Liste her değiştiğinde `kaydetVeGoster` fonksiyonu veriyi kaydediyor ve kartları baştan çiziyor. localStorage sadece yazı sakladığı için liste kaydedilirken `JSON.stringify`, okunurken `JSON.parse` kullanılıyor. Kalan hak `hak - gelmedigim` işlemiyle bulunuyor, kartın rengi de bu sonuca göre `if-else` ile seçiliyor. `for`, `if-else` ve fonksiyon yapıları C#'takine benziyor.

**Sonraki Adım:** Açık issue'lardan birini seçip geliştirmek.

---

## Tarih: 06.11.2026

**Amaç:** Repodaki .gitignore dosyasının ne işe yaradığını anlamak ve gerekip gerekmediğine karar vermek.

**AI'a Sorduğum:** "GitHub'da repoda duran .gitignore ne işe yarıyor?" diye sordum.

**AI Önerisi:** .gitignore'un Git'e hangi dosya ve klasörleri takip etmemesini söylediğini açıkladı. Bizim dosyamızda sadece geliştirme araçlarının geçici klasörlerinin yazdığını, bunların sitenin çalışmasıyla ilgisi olmadığını gösterdi.

**Benim Eylemim:** Dosyayı kaldırmaya karar verdim, AI da repodan sildi.

**Ne Öğrendim:** .gitignore, Git'in takip etmeyeceği dosyaları belirler. Sitenin çalışması için gerekli değildir ama olmadığında geçici dosyalar yanlışlıkla commit'e girebilir, bu yüzden dosyaları tek tek eklemek gerekir.

**Sonraki Adım:** Şu an yeni bir geliştirme planlamıyorum, açık issue'lar ileride ele alınacak.

---

## Tarih: 07.12.2026

**Amaç:** Hocanın final için istediklerini tamamlamak: en az dört etiketli issue, en az iki branch, arama, filtreleme veya sıralama, yeni bir kullanıcı etkileşimi ve özellikleri ilgili branch üzerinden GitHub'a göndermek.

**AI'a Sorduğum:** Hocanın istek listesini verdim ve "Buna göre kontrol et, eksikleri yapalım." dedim.

**AI Önerisi:** Önce repoyu kontrol etti: 15 issue ve iki boş branch vardı ama arama, filtre/sıralama ve yeni etkileşim yoktu, #15 numaralı issue'nun etiketi de yoktu. Yeni etkileşim için açık duran #9 "Silinen dersi geri alma" issue'sunu önerdi, ben de onu seçtim. AI `ozellik` ve `dokumantasyon` etiketlerini oluşturdu, dört yeni issue açtı (#16 arama, #17 filtreleme, #18 sıralama, #19 dokümantasyon). Her özelliği ayrı branch'te yazdı (`ozellik/arama`, `ozellik/filtre-siralama`, `ozellik/geri-al`), her biri için Pull Request açıp `main`'e birleştirdi. Arama, filtre ve sıralamayı aynı `kaydetVeGoster` fonksiyonunun içinde birlikte çalışacak şekilde yazdı. Silme onay penceresini kaldırıp yerine 6 saniyelik "Geri al" bildirimi koydu. Her adımı tarayıcıda test etti; telefonda sıralama seçeneğinin yazısı kesildiği için yazıyı kısalttı.

**Benim Eylemim:** Hocanın listesini AI'a verip eksikleri çıkarttım. Yeni etkileşim olarak önerilen fikirlerden "Silinen dersi geri alma"yı seçtim. Özelliklerin ayrı branch'lerde yapılıp Pull Request ile birleştirilmesini istedim, çünkü hoca böyle istemişti.

**Ne Öğrendim:** Branch, `main`'i bozmadan ayrı bir kopyada çalışmak demek. İş bitince Pull Request ile `main`'e birleştiriliyor. Issue yapılacak işi anlatıyor, etiketler de işleri gruplandırıyor. Arama için `includes`, sıralama için `sort` kullanılıyor. `toLocaleLowerCase("tr")` yazılmazsa İ ve I harfleri yanlış eşleşiyor.

**Sonraki Adım:** Hocanın istediği yönetim panelini eklemek.

---

## Tarih: 17.12.2026

**Amaç:** Hocanın istediği yönetim panelini (Admin Panel) eklemek: dashboard, ders ekleme, listeleme, güncelleme, silme (CRUD) ve verilerin kalıcı olması.

**AI'a Sorduğum:** Hocanın ödev metnini verdim ve "Projeyi biraz detaylandırmak lazım ki hocanın dediklerini yapabilelim." dedim.

**AI Önerisi:** Formda en az 5 alan istendiği için bir derse yeni alanlar eklemeyi önerdi ve seçenek sundu. Ben "ders programı" seçeneğini seçtim: ders kodu, öğretim görevlisi, gün, saat ve derslik eklendi, ID ve eklenme tarihi otomatik veriliyor. Ana sayfadaki ekleme formu ve Sil butonunun panele taşınmasını da seçtim. AI `admin.html`, `admin.css` ve `admin.js` dosyalarını yazdı. İki sayfanın ortak kullandığı okuma, kaydetme, ID verme ve durum fonksiyonlarını `veri.js` dosyasına taşıdı. Daha önce kaydedilmiş derslerin kaybolmaması için bu derslere otomatik ID verdi. Silinen dersin ID'si başka derse tekrar verilmesin diye son ID'yi ayrıca sakladı. Zorunlu alanları JavaScript ile kontrol edip hatayı alanın altına yazdı. Silme onayı için HTML'in `<dialog>` penceresini kullandı. Panel ve site ayrı sekmelerde açıkken değişiklik yenilemeden görünsün diye `storage` olayını dinledi. Ana sayfadaki Sil ve Geri al kaldırıldı, + ve − butonları ile arama, filtre ve sıralama kaldı. Her işlemi tarayıcıda test etti: eski verinin korunması, zorunlu alan uyarıları, ekleme, tabloda arama, düzenleme, onaylı silme, iki sekme arasında güncelleme, boş durumlar. Telefonda tablo sayfası yana taşıyordu, sebebini bulup düzeltti.

**Benim Eylemim:** Derse hangi alanların ekleneceğini ben seçtim: "ders programı" seçeneğiyle kod, hoca, gün, saat ve derslik eklendi. Ders ekleme ve silmenin sadece panelde olmasına karar verdim, böylece ana sayfa sadece takip için kaldı.

**Ne Öğrendim:** CRUD; ekleme, okuma, güncelleme ve silme demek. Her dersin benzersiz bir ID'si olunca hangi dersin düzenleneceği veya silineceği karışmıyor. İki sayfa aynı localStorage kaydını kullandığı için ortak fonksiyonları `veri.js` dosyasında bir kere yazmak yetiyor. `storage` olayı, bir sekmedeki değişikliği diğer sekmeye haber veriyor.

**Sonraki Adım:** Sitenin tasarımını yenilemek.

---

## Tarih: 17.12.2026 (yeni tasarım)

**Amaç:** Siteyi Inter fontuyla yeniden tasarlamak, sade durmaması için yeni özellikler eklemek ve hocanın yönetim paneli listesini eksiksiz korumak.

**AI'a Sorduğum:** "Inter fontunu kullan, sitenin tasarımını değiştir, özellik ekleyebilirsen iyi olur, sade durmasın. Hocanın istediği her şeyi eksiksiz yapmalıyız." dedim.

**AI Önerisi:** Önceki tasarım kuralı (minimalist-ui) Inter'i yasakladığı için tasarım skill'i olarak impeccable'ı önerdi, ben de onu seçtim. Eklenecek özellikler için de seçenek sundu. Ben haftalık ders programını, devamsızlık geçmişini (#8) ve koyu temayı seçtim. Dersleri tek tek eklememek için örnek veri istedim. AI önce ürün bilgisini PRODUCT.md dosyasına yazdı. Sonra birkaç görsel yön çıkardı, ben "Kampüs Kartı" yönünü seçtim: her ders bir öğrenci kartı gibi görünüyor ve devamsızlık hakkı kartın altındaki deliklerle gösteriliyor. Her gelmediğim haftada bir delik deliniyor. Ana sayfaya "Bugün" bölümü ve haftalık program eklendi. Kartın altına tarihli devamsızlık geçmişi eklendi. Açık/koyu tema `tema.js` dosyasıyla yapıldı. Örnek dersler `veri.js` dosyasına eklendi. Panelde genel bakışa kalan toplam hak, durum dağılımı çubuğu ve sınıra en yakın dersler listesi geldi. Silme onayı penceresi örnek veri yüklerken de kullanılıyor. Tablo dizüstü ekranda taşınca Sil butonu görünmüyordu. AI işlem sütununu sağa sabitleyerek düzeltti. Her şeyi açık ve koyu temada, bilgisayar ve telefon genişliğinde tarayıcıda test etti, hocanın listesini madde madde yeniden denedi.

**Benim Eylemim:** Inter fontunu ben istedim. Tasarım skill'i olarak impeccable'ı, görünüm olarak da gösterilen yönler arasından "Kampüs Kartı"nı seçtim. Eklenecek özelliklerden haftalık programı, devamsızlık geçmişini ve koyu temayı seçtim, denemesi kolay olsun diye örnek veri istedim.

**Ne Öğrendim:** CSS değişkenleri sayesinde koyu tema için bütün kodu yeniden yazmak gerekmiyor, sadece renk değerleri değişiyor. Tasarım kararlarını DESIGN.md gibi bir dosyaya yazınca sonraki değişiklikler de aynı görünüme uyuyor.

**Sonraki Adım:** Projeye yapay zekâ destekli bir özellik eklemek.

---

## Tarih: 30.12.2026

**Amaç:** Son ödev için siteye çalışan bir yapay zekâ özelliği eklemek ve siteyi yeniden yayınlamak.

**Kullandığım yapay zekâ araçları:** Kodu yazarken Claude Code. Sitedeki asistanda Cloudflare Workers AI üzerinde çalışan Gemma 4 modeli (`gemma-4-26b-a4b-it`), hata verirse yedek olarak GLM 4.7 Flash.

**Eklediğim özellik:** Devamsızlık Asistanı. Ana sayfadaki sohbet kutusuna "En riskli dersim hangisi?" veya "Pazartesi gelmesem ne olur?" gibi sorular yazılıyor, asistan sitede kayıtlı derslere bakıp Türkçe cevap veriyor.

**AI'a Sorduğum:** Ödev metnini verdim ve son ödev olduğu için eksiksiz olmasını istedim.

**AI Önerisi:** Site herkese açık olduğu için API anahtarının koda yazılamayacağını söyledi ve üç servis seçeneği sundu. Hesap istemeyen ücretsiz bir servisi denedi ama o servis ders sorusuna yanlış cevap verdi. Bu yüzden Cloudflare Workers AI'ı önerdi. Sitedeki sohbeti `asistan.js` dosyasına, modele soran küçük ara sunucuyu `asistan-sunucu/worker.js` dosyasına yazdı. İlk testte model "2 hafta daha gelmesem?" sorusuna yanlış cevap verdi: sınır aşıldığı halde "dersten kalmazsın" dedi. AI bunu düzeltmek için bütün sonuçları `asistan.js` içinde hesaplatıp modele hazır verdi. Sonraki testte 12 sorunun hepsinde sayılar doğru çıktı. Konu dışı soruyu, boş ders listesini, bağlantı kopmasını, koyu temayı ve telefon genişliğini de tarayıcıda test etti. Benim mobil hattımın `workers.dev` adresini açmadığını fark etti ve kendi alan adıma bağlamayı önerdi. Ben çalışan siteme dokunmak istemeyince Google Apps Script ile yedek yol hazırladı: birinci adres açılmazsa site soruyu Google üzerinden gönderiyor.

**Benim Eylemim:** Servis seçeneklerinden Cloudflare Workers AI'ı seçtim ve Cloudflare hesabımla giriş yapıp izin verdim. Alan adımın nameserver ayarını değiştirmek istemedim, çünkü üzerinde çalışan bir sitem var. Onun yerine yedek yolun kodunu Google hesabımda yayınladım ve adresini siteye eklettim. Bu dosyada boş kalan kısımları da AI'a benim ağzımdan yazdırdım.

**Ne Öğrendim:** Yapay zekâ modeli basit bir çıkarma işleminde bile yanılabiliyor. Bu yüzden hesabı kod yapmalı, model sadece hazır bilgiyi yorumlamalı. GitHub Pages'te sunucu kodu çalışmadığı için yapay zekâya bağlanmak için ayrı bir ara sunucu gerekiyor. `fetch` ile bu sunucuya istek atılıyor, `await` ile cevap bekleniyor. CORS, sunucunun hangi sitelerden gelen istekleri kabul edeceğini belirliyor. Bir site bende açılsa bile başka hatta açılmayabilir, bu yüzden farklı ağları düşünmek ve yedek yol hazırlamak gerekiyor.

**Sonraki Adım:** Açık kalan fikirlerden verileri dosyaya aktarma ve geri yükleme (#10) özelliğini eklemek.

---
