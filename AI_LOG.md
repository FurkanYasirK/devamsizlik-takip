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

## Tarih: 17.12.2026

**Amaç:** Hocanın istediği yönetim panelini (Admin Panel) eklemek: dashboard, ders ekleme, listeleme, güncelleme, silme (CRUD) ve verilerin kalıcı olması.

**AI'a Sorduğum:** Hocanın ödev metnini verdim ve "Projeyi biraz detaylandırmak lazım ki hocanın dediklerini yapabilelim." dedim.

**AI Önerisi:** Formda en az 5 alan istendiği için bir derse yeni alanlar eklemeyi önerdi ve seçenek sundu. Ben "ders programı" seçeneğini seçtim: ders kodu, öğretim görevlisi, gün, saat ve derslik eklendi, ID ve eklenme tarihi otomatik veriliyor. Ana sayfadaki ekleme formu ve Sil butonunun panele taşınmasını da seçtim. AI `admin.html`, `admin.css` ve `admin.js` dosyalarını yazdı. İki sayfanın ortak kullandığı okuma, kaydetme, ID verme ve durum fonksiyonlarını `veri.js` dosyasına taşıdı. Daha önce kaydedilmiş derslerin kaybolmaması için bu derslere otomatik ID verdi. Silinen dersin ID'si başka derse tekrar verilmesin diye son ID'yi ayrıca sakladı. Zorunlu alanları JavaScript ile kontrol edip hatayı alanın altına yazdı. Silme onayı için HTML'in `<dialog>` penceresini kullandı. Panel ve site ayrı sekmelerde açıkken değişiklik yenilemeden görünsün diye `storage` olayını dinledi. Ana sayfadaki Sil ve Geri al kaldırıldı, + ve − butonları ile arama, filtre ve sıralama kaldı. Her işlemi tarayıcıda test etti: eski verinin korunması, zorunlu alan uyarıları, ekleme, tabloda arama, düzenleme, onaylı silme, iki sekme arasında güncelleme, boş durumlar. Telefonda tablo sayfası yana taşıyordu, sebebini bulup düzeltti.

**Benim Eylemim:** _(Kendim dolduracağım: paneli denediğimde neye baktım, neyi değiştirdim.)_

**Ne Öğrendim:** _(Kendim dolduracağım.)_

**Sonraki Adım:** _(Kendim dolduracağım.)_

---

## Tarih: 17.12.2026 (yeni tasarım)

**Amaç:** Siteyi Inter fontuyla yeniden tasarlamak, sade durmaması için yeni özellikler eklemek ve hocanın yönetim paneli listesini eksiksiz korumak.

**AI'a Sorduğum:** "Inter fontunu kullan, sitenin tasarımını değiştir, özellik ekleyebilirsen iyi olur, sade durmasın. Hocanın istediği her şeyi eksiksiz yapmalıyız." dedim.

**AI Önerisi:** Önceki tasarım kuralı (minimalist-ui) Inter'i yasakladığı için tasarım skill'i olarak impeccable'ı önerdi, ben de onu seçtim. Eklenecek özellikler için de seçenek sundu. Ben haftalık ders programını, devamsızlık geçmişini (#8) ve koyu temayı seçtim. Dersleri tek tek eklememek için örnek veri istedim. AI önce ürün bilgisini PRODUCT.md dosyasına yazdı. Sonra birkaç görsel yön çıkardı, ben "Kampüs Kartı" yönünü seçtim: her ders bir öğrenci kartı gibi görünüyor ve devamsızlık hakkı kartın altındaki deliklerle gösteriliyor. Her gelmediğim haftada bir delik deliniyor. Ana sayfaya "Bugün" bölümü ve haftalık program eklendi. Kartın altına tarihli devamsızlık geçmişi eklendi. Açık/koyu tema `tema.js` dosyasıyla yapıldı. Örnek dersler `veri.js` dosyasına eklendi. Panelde genel bakışa kalan toplam hak, durum dağılımı çubuğu ve sınıra en yakın dersler listesi geldi. Silme onayı penceresi örnek veri yüklerken de kullanılıyor. Tablo dizüstü ekranda taşınca Sil butonu görünmüyordu. AI işlem sütununu sağa sabitleyerek düzeltti. Her şeyi açık ve koyu temada, bilgisayar ve telefon genişliğinde tarayıcıda test etti, hocanın listesini madde madde yeniden denedi.

**Benim Eylemim:** _(Kendim dolduracağım: yeni tasarımı denediğimde neye baktım, neyi değiştirdim.)_

**Ne Öğrendim:** _(Kendim dolduracağım.)_

**Sonraki Adım:** _(Kendim dolduracağım.)_

---
