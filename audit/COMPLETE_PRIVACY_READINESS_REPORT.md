# Kariyol — Gizlilik, İzin, Güvenlik ve Hukuki Hazırlık Denetimi

**Denetim tarihi:** 1 Ocak 2027  
**Durum:** Teknik kaynak incelemesi ve sınırlı yerel doğrulama tamamlandı. Kullanıcının bildirdiği veri sorumlusu adı ve e-posta ile `/privacy` sayfası erişilebilir. **Hizmetin hukuken yayına hazır olduğu sonucuna varılamaz.** Amaç/hukuki şart eşlemesi, üretim altyapısı ve Gemini aktarım ayrıntıları doğrulanmadan AI etkin dağıtım yapılmamalıdır.

> Bu rapor hukuki görüş değildir. Hukuki belgeler, gerçek veri sorumlusu ve hizmet sağlayıcı bilgileri doldurulması gereken taslaklardır. Aşağıdaki değerlendirme yalnızca incelenen kaynak kodu ve belirtilen yerel test kapsamı içindir; üretim davranışını veya sağlayıcı sözleşmelerini kanıtlamaz.

## 1. Genel sonuç

Kariyol'un temel CV düzenleme akışı tarayıcıda yerel çalışır. Uygulama kaynak kodunda hesap, Kariyol bulut CV veritabanı, analitik SDK'sı, reklam izleyicisi veya uygulama tarafından tanımlanmış cookie akışı bulunmadı. Kullanıcı tarafından verilen veri sorumlusu adı ve e-posta `/privacy` sayfasında gösteriliyor. Barındırma için Firebase kullanılacaktır. AI isteği kullanıcı tarafından başlatıldığında seçilen içerik Kariyol sunucu API'sinden Google Gemini'ye gider. Kullanıcı bir ilan URL'si gönderdiğinde Kariyol sunucusu hedef sayfaya da istek yapar.

API'lerde çapraz kaynaklı basit istek ve büyük gövde riskini azaltan kaynak/MIME doğrulaması ile 6 MB akış boyutu sınırı eklendi. Üretim CSP yapılandırmasında `unsafe-eval` kaldırıldı. “Tüm yerel verileri sil” eylemi artık tema tercihi anahtarını da kaldırıyor.

**Önemli açıklar:** KVKK aydınlatma metnindeki amaç/hukuki şart eşlemesi tamamlanmadı; Google'ın veri işleme konumu, günlükleri ve aktarım mekanizması doğrulanmadı; ilan URL'si DNS rebind/pinning riskine karşı tamamen kanıtlanmış değil; IP hız sınırı proxy başlıklarına ve tek süreç belleğine bağlı. Firebase barındırma proje ayarları ve gerçek üretim doğrulamaları tamamlanmalıdır. Bu başlıklar çözümlenmeden “tam uyumlu” veya “yayına hazır” denmemelidir.

## 2. Kapsam ve yöntem

İncelenenler: `src` içindeki sayfalar, istemci bileşenleri, veritabanı ve AI akışları; API rotaları; `package.json`; Next.js güvenlik başlıkları; JSON/PDF/görsel dosya yolları; README ve mevcut gizlilik metinleri; ilgili doğrudan bağımlılıklar. Gizli ortam dosyaları açılmadı. `.env.example` yalnızca yer tutucu örnek içeriyor.

Yerel `http://localhost:3000` uygulaması açıldı. AI sağlayıcısına gerçek istek gönderilmedi ve gerçek CV içeriği kullanılmadı. Tarayıcıda yalnızca tekil çerez adları ve kaynak origin'leri gözlendi; çerez değerleri incelenmedi. Üretim barındırma hesabı, reverse proxy/CDN ayarları ve Google sözleşme/panel ayarları bu çalışma alanından doğrulanamaz.

### Önem dereceleri

- **Kritik:** Üretime çıkmadan çözülmesi veya hizmetin ilgili kısmının kapalı tutulması gereken konu.
- **Yüksek:** Önemli veri güvenliği, aktarım veya kötüye kullanım riski; üretim öncesi ele alınmalı.
- **Orta:** Sağlayıcı/işletmeci yapılandırması, ilave savunma veya hukuk incelemesi gerektiren risk.
- **Düşük:** Şu an izleme/izinsiz işleme göstergesi olmayan, kapsamı sınırlı konu.

## 3. Depolama ve veri akışı envanteri

| Mekanizma / akış | Saklanan veya gönderilen bilgi | Amaç ve süre | Sınıf / tespit |
|---|---|---|---|
| IndexedDB (`cvora-db`, Dexie) | CV başlığı, şablon/dil, profil ve iletişim alanları, fotoğraf data URL'si, özet, ilan metni, deneyim, eğitim, yetenek, dil, sertifika, proje ve özel bölümler; arayüz dili, varsayılan CV dili ve tema | CV düzenleme ve ayarları tarayıcıda kalıcı tutma. Kullanıcı veya tarayıcı silene kadar; tarayıcı daha erken silebilir. Uygulama düzeyinde şifreleme yok. | Birinci taraf işlevsel depolama; HTTP cookie değildir. CV içerikleri kişisel ve hassas nitelikte bilgi barındırabilir. |
| `localStorage` (`theme`, `next-themes`) | Açık/koyu/sistem tema tercihi | Tema seçimini yenilemeler arasında tutma. Kullanıcı veya tarayıcı temizleyene kadar. | Birinci taraf tercih depolaması; takip amacı bulunmadı. |
| `sessionStorage` | Uygulama kaynak kodunda kullanım bulunmadı. | — | Bulunmadı. |
| HTTP/üçüncü taraf çerezleri | Ürün kodunda cookie ayarlama/kullanma API'si bulunmadı. Geliştirme tarayıcısında `__next_hmr_refresh_hash__` görüldü. | Bu çerez Next.js geliştirme HMR istemcisi tarafından yenileme hash'i için yazılıyor; ürün analitiği veya reklam kimliği değil. Gözlenen sayfa yanıtında `Set-Cookie` başlığı yoktu. Üretim çalışma zamanı test edilmedi. | Geliştirme ortamına ait framework çerezi; üretim sonucu ayrıca doğrulanmalı. |
| Cache Storage / Service Worker | Uygulama kodunda kullanım/kayıt bulunmadı. | Tarayıcının olağan HTTP önbelleği uygulama Cache API kullanımıyla aynı değildir. | Bulunmadı. |
| Sunucu süreç belleği | AI hız sınırlayıcısı için IP adresi ve istek zamanları; `x-forwarded-for` ilk değeri veya `x-real-ip` kullanılıyor. | Bellek içi Map; istek penceresi ve temizlik döngüsüyle süpürülür. Süreç yeniden başladığında kaybolur. | Operasyonel hız sınırı. Proxy/hosting erişim günlükleri bundan ayrı ve bilinmiyor. |
| Kullanıcı indirmeleri | JSON yedeğinde CV ve ayarlar; PDF'de CV içeriği | PDF istemcide `@react-pdf/renderer` ile oluşturulur; JSON/PDF tarayıcı indirmesine verilir. Uygulama bunları sonradan silmez. | Kullanıcının indirme klasörü/cihazı tarafından yönetilen dosyalar. |
| AI API isteği | Yeniden yazmada seçilen metin ve isteğe bağlı bağlam; analizde CV'nin kişisel/iletişim alanları hariç içerik bölümleri; iş eşleştirmede benzer CV bölümleri ile ilan metni/görseli | Yalnızca kullanıcı ilgili AI akışını başlatıp onay kontrolünü işaretlediğinde Kariyol API'sine, oradan Google Gemini'ye gönderilir. Uygulama kodunda kalıcı sunucu CV veritabanına yazım bulunmadı. Sağlayıcı/barındırma günlükleri bilinmiyor. | Üçüncü taraf veri aktarımı. Serbest metin kişisel bilgi içerebilir; yapılandırılmış iletişim alanlarının dışlanması tam anonimleştirme değildir. |
| AI onay kontrolü durumu | Checkbox seçimi | İlgili bileşenin belleğinde tutulur; kalıcı çerez/depolama tercihi olarak saklanmaz. | Teknik gönderim kapısı; hukuki açık rıza değerlendirmesinin yerine geçmez. |
| İlan URL'si | Kullanıcının URL'si; erişilebilirse sayfa metni | Kullanıcı iş eşleştirmeyi gönderince Kariyol sunucusu URL'ye istek atar; alınan metin AI isteğine eklenebilir. | Harici hedef site ayrı alıcıdır; DNS tabanlı iç ağ koruması tamamlanmamış. |
| AI ekran görüntüsü | Kullanıcının yüklediği PNG/JPEG/WebP içeriği, base64 biçiminde | Tarayıcıda `FileReader` ile okunur; gönderim yalnızca eşleştirme isteğinde olur. İstemci boyut sınırı yaklaşık 4 MiB, API gövde sınırı 6 MB; sunucu imza kontrolü yapar. | Genel PDF/DOCX yükleme ya da sunucu dosya deposu bulunmadı. Görsel meta verisinin temizlendiği doğrulanmadı. |
| Harici kaynaklar | Sayfa kaynakları | Kaynak taraması ve yerel landing sayfası gözleminde kaynak origin'i yalnızca `http://localhost:3000` idi; fontlar/varlıklar yerel. | Google Fonts/CDN/analitik tarayıcı çağrısı gözlenmedi. Üretim dağıtım zinciri ayrıca incelenmeli. |

## 4. Bulgular ve yapılması gerekenler

### F-01 — Gerçek veri sorumlusu ve yayımlanabilir aydınlatma metni eksik

- **Önem:** **Kritik — kamuya açık dağıtım öncesi**
- **Mevcut durum:** Önceki durumda sitede tam bildirim yoktu. Bu çalışma sırasında kullanıcının verdiği Aziz ÇAYIROĞLU adı ve `azizcayirogluu@gmail.com` e-postasıyla `/privacy` sayfası oluşturuldu ve footer bağlantıları eklendi. Posta/tebligat adresi sağlanmadı; amaç başına hukuki şart, tam alıcı/retention bilgileri ve başvuru süreci doğrulanmadı. Sayfa tamamlanmamış taslak olduğunu görünür biçimde belirtir; KVKK ve gizlilik dokümanları da hukuk incelemesi taslağıdır.
- **Risk:** Eksik bilgileri tamamlanmış resmi aydınlatma metni gibi sunmak kullanıcıyı yanıltabilir; başvuruların doğrulanmış yöntemi henüz belirli değil.
- **Öneri:** Adres, işletmeci statüsü, veri kategorileri, amaçlar, hukuki şart, alıcı, saklama ve başvuru süreçlerini tamamlayın. Hukukçu incelemesi ve ürün metniyle eşleştirme sonrası taslak uyarısını kaldırın.
- **Doğrulama:** `/privacy` sayfasını TR/EN görünümünde, footer linklerinden ve mobil viewport'ta kontrol edin; yayımlanacak metni gerçek servis/altyapı envanteriyle karşılaştırıp başvuru kanalını uçtan uca deneyin.

### F-02 — Gemini ve muhtemel yurt dışı aktarımın hukuki/sağlayıcı ayrıntıları belirsiz

- **Önem:** **Yüksek**
- **Mevcut durum:** Sunucu tarafı AI sağlayıcısı Google Gemini'dir. API anahtarı `GEMINI_API_KEY` olarak sunucu tarafında okunur; `server-only` sınırı vardır ve `NEXT_PUBLIC_` anahtarı bulunmadı. AI onayı olmadan doğrulayıcı istekleri reddeder. Google tüzel kişisi, işleme bölgesi, saklama/eğitim ayarları, alt işleyenler ve m. 9 aktarım mekanizması depo kaynaklarından belirlenemez.
- **Risk:** CV içeriği ve ilan bilgisi bir üçüncü tarafa aktarılır. Aktarım ülkesi/mekanizması doğrulanmadan uygunluk iddiası veya AI özelliğini kullanıma açma kararı verilemez.
- **Öneri:** AI'ı devreye almadan önce Google'ın kullanılan API ürünü için güncel şartlarını ve sözleşme tarafını doğrulayın; veri akışını, saklama ayarlarını, aktarım ülkesini ve geçerli KVKK m. 9 mekanizmasını hukukçu/sağlayıcı ile belgeleyin. AI'ı temel CV işlevlerinden ayrı ve isteğe bağlı tutun.
- **Doğrulama:** Sağlayıcı sözleşmesi, hesap/bölge ayarı, alt işleyen listesi ve istek payload'ını karşılaştıran onaylı veri akış şeması.

### F-03 — CV verisi tarayıcıda şifrelenmeden duruyor

- **Önem:** **Yüksek**
- **Mevcut durum:** CV ve ayarlar IndexedDB'de; tema tercihi `localStorage` içindedir. Yerel depolamada uygulama düzeyinde şifreleme yoktur. Hesap/sunucu eşitlemesi yoktur. JSON yedeği CV ve ayarları içerebilir.
- **Risk:** Ortak cihaz/profil erişimi veya aynı origin altında çalışan zararlı kod CV verilerini okuyabilir. Tarayıcı verisi temizlenirse yedeksiz CV kaybı olabilir.
- **Öneri:** Bu gerçeği açıkça bildirin; cihaz/parola paylaşımı riskini ve yedek ihtiyacını açıklayın. Yerel veriyi şifreleme kararı tehdit modeli ve kullanılabilirlik incelemesine dayanmalı; anahtar güvenli saklama yöntemi olmadan “şifreli” iddiası eklenmemeli.
- **Doğrulama:** IndexedDB içerik ve dışa aktarma/silme akışını test edin; cihaz ve XSS tehdit modelini gözden geçirin.

### F-04 — AI API kötüye kullanım ve CSRF yüzeyi

- **Önem:** Önceden **Yüksek**; temel tarayıcı çapraz-kaynak riski için düzeltme yapıldı, doğrudan API kötüye kullanımı sürüyor.
- **Mevcut durum:** AI POST rotaları herkese açık, hesap kimlik doğrulaması yok. Önceden JSON gövdesi sınırlandırılmadan okunuyordu ve `Origin`/MIME kontrolü yoktu. Bu denetimde üç POST rotasına aynı-origin `Origin` kontrolü, `application/json` şartı ve akış halinde 6.000.000 bayt üst sınırı eklendi. `consent: true` hâlâ istemciden gelen bir değerdir; kötü niyetli doğrudan istemci bu değeri taklit edebilir. Aynı-origin kontrolü kimlik doğrulama değildir.
- **Risk:** Yalnızca CORS'a güvenmek, basit çapraz-kaynak isteklerini engellemez; doğrudan API istemcileri ücretli AI kullanımını tetiklemeyi deneyebilir.
- **Öneri:** Üretim edge/proxy katmanında güvenilir origin ve istek hacmi sınırı uygulayın; proxy arkasında `request.url` dış origin'i doğru yansıtıyor mu doğrulayın; AI kapalı/anahtarsız dağıtım davranışını test edin. Teknik checkbox'ı hukuki açık rıza kanıtı saymayın.
- **Doğrulama:** Birim testleri farklı/missing `Origin`, yanlış MIME, hatalı JSON ve aşırı gövdeyi; yerel tarayıcı testi same-origin istekte rıza yokken 403 ve `text/plain` için 415 yanıtını doğruladı. Edge seviyesindeki limitler ayrıca test edilmelidir.

### F-05 — IP hız sınırı istemci IP başlığına ve tek süreç belleğine bağlı

- **Önem:** **Yüksek**
- **Mevcut durum:** Varsayılan hız sınırı 20 istek/60 saniye ve süreç içi Map'tir. IP, `x-forwarded-for` başlığının ilk elemanından; yoksa `x-real-ip` başlığından alınır. Bu sınır birden çok sunucu örneği arasında paylaşılmaz.
- **Risk:** Proxy başlıkları güvenilir edge tarafından temizlenip yeniden yazılmazsa IP taklit edilebilir; dağıtık/sunucusuz örneklerde sınır aşılabilir. Host erişim günlükleri ayrıca IP saklayabilir.
- **Öneri:** Seçilen hosting sağlayıcısının güvenilir istemci IP başlığını doğrulayın ve uygulamaya doğrudan güvenilmeyen `X-Forwarded-For` erişimini kapatın. Üretimde gerekiyorsa dağıtık edge rate limit kullanın.
- **Doğrulama:** Proxy üstünden gerçek IP testleri, sahte XFF denemeleri, çoklu instance testi ve günlük saklama ayarı kontrolü.

### F-06 — Kullanıcı URL'si için SSRF koruması iyileştirildi; DNS rebind/pinning açık

- **Önem:** **Yüksek**
- **Mevcut durum:** Literal loopback/özel ağ/metadata adresleri engelleniyor ve yönlendirmeler tekrar doğrulanıyor; yalnızca HTTP(S) kabul ediliyor. Host adları DNS ile çözümlenip IPv4/IPv6 özel veya ayrılmış adreslere yönlenip yönlenmediği kontrol ediliyor. `fetch` DNS çözümlemesini bağlanılan IP'ye pinning yapmadığından DNS rebinding ve tam pinning doğrulaması açık.
- **Risk:** Saldırganın kontrolündeki alan adı, sunucu tarafından iç ağa veya metadata servisine yönlendirilebilir. Yeniden yönlendirme kontrolü DNS çözümlemesini tek başına güvenli hale getirmez.
- **Öneri:** Üretimde öncelikli olarak egress firewall/izin listesi veya URL getirme özelliğini kapatma değerlendirilmelidir. Mevcut DNS kontrolü ek savunmadır; doğrulanan genel IP'ye bağlantı pinning'i ve DNS rebind testleri eklenmelidir.
- **Doğrulama:** IPv4/IPv6 özel adresleri, DNS ile özel adrese çözülen hostlar, yönlendirmeler ve DNS değişimi senaryolarıyla izole güvenlik testleri.

### F-07 — Harici ilan yanıtı akış sınırı eklenmiştir

- **Önem:** **Orta**
- **Mevcut durum:** İlan URL'si getirme akışında 8 saniye timeout, üç yönlendirme üst sınırı, 1.000.000 bayt yanıt akışı sınırı ve 14.000 karakter metin kırpması vardır.
- **Risk:** Büyük/akış halinde yanıtlar kaynak tüketebilir; sonradan karakter kırpmak indirme belleğini sınırlamaz.
- **Öneri:** Stream sınırını gerçek ilan sayfalarıyla doğrulayın; desteklenen HTML/text yanıtları için Firebase fonksiyon/yayımlama limitlerini de ölçün.
- **Doğrulama:** Büyük `Content-Length`, başlıksız büyük stream, desteklenmeyen MIME ve yavaş yanıt testleri.

### F-08 — Barındırma günlükleri, yedekler ve ihlal müdahalesi doğrulanamıyor

- **Önem:** **Yüksek**
- **Mevcut durum:** Barındırma olarak Firebase kullanılacaktır, ancak gerçek Firebase Hosting/Cloud proje ayarları, CDN/WAF, log ve saklama süresi repoda yok. Google Gemini kayıtlarının süresi de bilinmiyor. Kod deposunda işletmeciye ait olay müdahale sorumlusu veya operasyonel ihlal planı bulunmadı.
- **Risk:** Kod yerel CV veritabanı oluşturmuyor olsa bile platform erişim/hata günlükleri IP veya istek metaverisi tutabilir; ihlal olduğunda bildirim ve delil süreçleri hazır olmayabilir.
- **Öneri:** Sağlayıcı, alt işleyen, bölge, erişim logları, yedekler, silme süreleri ve olay iletişim zincirini yazılı envantere alın. Kurulun 2019/10 duyurusundaki “en kısa sürede” yaklaşımını, 72 saat yorumunu ve ilgili kişi bilgilendirmesini hukuk danışmanıyla teyit edin; olay planı ve tatbikat hazırlayın.
- **Doğrulama:** Üretim paneli/sözleşme incelemesi, log örneklemesi, yedek silme testi ve olay müdahale masa başı tatbikatı.

### F-09 — İçerik Güvenlik Politikası'nda `unsafe-inline` kalıyor

- **Önem:** **Orta**
- **Mevcut durum:** `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` ve kamera/mikrofon/konumu reddeden Permissions-Policy var. Üretim `script-src` için `unsafe-eval` kaldırıldı; `unsafe-inline` script/style kuralları devam ediyor. Kaynak taramasında `dangerouslySetInnerHTML`, `innerHTML` veya `eval` kullanımı bulunmadı.
- **Risk:** Inline script izni CSP'nin XSS etkisini sınırlama gücünü düşürür. Üretimde gönderilen gerçek header ayrıca doğrulanmadı.
- **Öneri:** Uygun Next.js nonce/hash CSP tasarımını ayrı regresyon testiyle değerlendirin; inline iznini ancak uygulama uyumluysa kaldırın.
- **Doğrulama:** Üretim sunucusu HTTP yanıtında CSP header kontrolü; build ve temel sayfa/AI/PDF akışlarıyla CSP regresyon testi.

### F-10 — Geliştirme çerezi gözlendi; ürün cookie banner'ı gerektiren kategori bulunmadı

- **Önem:** **Düşük** (üretimde doğrulama şartı var)
- **Mevcut durum:** `http://localhost:3000` üzerinde `document.cookie` yalnızca `__next_hmr_refresh_hash__` adını gösterdi. Next.js'in geliştirme HMR bundle'ı bu cookie'yi istemci tarafında yenileme hash'i için set ediyor. Uygulama kaynak kodunda cookie ayarlama, analitik veya reklam kodu yok; görülen sayfa kaynak origin'i localhost'tu. Geçerli ana sayfa HTTP yanıtında `Set-Cookie` gözlenmedi. Üretim çalışma zamanı/hosting testi yapılmadı.
- **Risk:** Geliştirme çerezini ürün takibi sanmak gereksiz banner'a; üretim çerezlerini doğrulamadan “hiç cookie yok” demek ise eksik bilgilendirmeye yol açabilir.
- **Öneri:** Bu kaynak incelemesine dayanarak isteğe bağlı cookie kategori banner'ı eklenmedi ve `docs/COOKIE_POLICY.md` oluşturulmadı. Üretime dağıtım öncesi temiz profil ve production runtime'da cookie/Set-Cookie/resource-origin kontrolü yapın. Gerçek isteğe bağlı takip eklenirse başlatmadan önce hukuk incelemesi ve uygun tercih akışı tasarlayın.
- **Doğrulama:** Üretim URL'sinde yeni/temiz profille `document.cookie`, yanıt başlıkları, kaynak origin'leri ve sağlayıcı scriptlerini kontrol edin.

### F-11 — Dosya işleme kapsamı ve metadata

- **Önem:** **Orta**
- **Mevcut durum:** PDF oluşturma tarayıcıda; JSON yedeği tarayıcıda parse edilip boyut/şema/depth/count sınırlarıyla doğrulanıyor (5 MiB üst sınır). Genel PDF/DOCX yükleme veya sunucu dosya deposu yok. Job-match için PNG/JPEG/WebP ekran görüntüsü kabul ediliyor; istemci yaklaşık 4 MiB, API gövdesi 6 MB sınırı ve dosya imzası kontrolü mevcut. Görselin metadata'sı gönderimden önce ayıklanmıyor.
- **Risk:** Görsel içeriği ve içerebileceği metadata, onaylı AI isteğinde Google'a aktarılabilir. JSON yedeği CV kişisel verisi taşır.
- **Öneri:** Yükleme öncesi açık bilgilendirme ve boyut kontrolünü koruyun; görsel metadata gereksizse tarayıcıda yeniden kodlama/temizleme değerlendirin. Yedek dosyalarının hassasiyetini açıklayın.
- **Doğrulama:** Tür taklidi, imza, boyut sınırı, EXIF içeren örnek ve yedek içe aktarma testleri.

### F-12 — Üçüncü taraf font/CDN/izleyici kodu saptanmadı

- **Önem:** **Düşük**
- **Mevcut durum:** İncelenen sayfa kaynakları ve font/varlık yolları yerel; Google Fonts/CDN, reklam etiketi, ürün analitiği veya üçüncü taraf tarayıcı SDK'sı tespit edilmedi. Gemini ve kullanıcı URL'si akışları tarayıcı sayfa kaynağı yüklemesi değil, kullanıcı başlatımlı sunucu veri akışlarıdır.
- **Risk:** Üretim DNS/CDN/hosting katmanında repoda görünmeyen kaynaklar eklenebilir.
- **Öneri:** Üretim dağıtımı ve tag manager/panel yapılandırmasını denetleyin; kaynak değişikliklerini izleyin.
- **Doğrulama:** Temiz profilde Network kaynağı/origin envanteri ve HTML script/font kaynak listesi.

### F-13 — VERBİS, 5809 ve ilgili kişi süreçleri işletmeci özelinde belirsiz

- **Önem:** **Orta**
- **Mevcut durum:** İşletmecinin ölçeği, faaliyet türü, istisnaları, elektronik haberleşme hizmeti sağlayıp sağlamadığı ve veri sorumlusu/işleyen rolleri bilinmiyor.
- **Risk:** VERBİS, 5809 sayılı Kanun veya çerez/elektronik haberleşme ikincil düzenlemelerinin uygulanabilirliği varsayımla belirlenemez. Hak başvuruları için gerçek kanal yok.
- **Öneri:** KVKK danışmanı/avukatıyla VERBİS ve 5809 değerlendirmesi; m. 11 başvuru süreci; m. 12 teknik/idari tedbir envanteri; ihlal müdahale ve saklama/imha prosedürü hazırlayın.
- **Doğrulama:** Yazılı hukuki değerlendirme, VERBİS karar kaydı/istisna gerekçesi, yayımlanmış başvuru kanalı ve denetlenebilir prosedür.

## 5. İzin ve şeffaflık kararı

- Genel cookie banner'ı eklenmedi. Kaynak kodunda isteğe bağlı analitik/reklam/izleme kategorisi yok; tarayıcı tercihi depolaması kendi başına otomatik olarak cookie veya açık rıza gerektirir şeklinde sınıflandırılmadı.
- Geliştirme ortamındaki Next.js HMR cookie'si rapora eklendi; bu ürün izleme kategorisi değildir. Production davranışı doğrulanmadı.
- AI, temel CV oluşturma işlevlerinden ayrıdır. İlgili akışta kullanıcı onay kontrolünü seçmeden istek gönderilmez ve sunucu da `consent: true` doğrular. Bu teknik davranış hukuki açık rıza ve aktarım şartı değerlendirmesinin yerine geçmez.
- Gizlilik aydınlatması ile AI gönderim kontrolü ayrı kavramlardır. `/privacy` sayfası landing ve uygulama footer'larından erişilebilir; eksik alanlar görünür biçimde belirtilir. `docs/` altındaki ayrıntılı politikalar da taslak niteliğindedir.

## 6. Oluşturulan ve değiştirilen dosyalar

### Teknik değişiklikler

- `src/lib/ai/request-guard.ts` — AI API POST isteklerinde aynı-origin, JSON MIME ve 6.000.000 baytlık akış sınırı.
- `src/lib/ai/errors.ts` — kaynak ve medya türü retleri için hata kodları.
- `src/app/api/ai/rewrite/route.ts` — yeni request guard ve sınırlandırılmış JSON okuma.
- `src/app/api/ai/analyze/route.ts` — aynı.
- `src/app/api/ai/job-match/route.ts` — aynı.
- `src/__tests__/ai-architecture.test.ts` — aynı-origin/yanlış-origin, JSON/MIME, bozuk JSON ve aşırı gövde testleri.
- `next.config.ts` — üretimde `unsafe-eval` kaldırıldı; geliştirme modu HMR uyumluluğu korunuyor.
- `src/components/settings/settings-client.tsx` — tüm yerel verileri temizlerken `next-themes` tema anahtarı da kaldırılıyor.
- `README.md` — AI checkbox'ının teknik gönderim kapısı olduğu, yasal dayanak kararı olmadığı ve Next.js geliştirme HMR çerezi/üretim sınırı her iki dilde açıklandı.

### Hukuk ve denetim taslakları

- `docs/PRIVACY_POLICY.md` — gerçek işletmeci ve hukuk incelemesi için yer tutuculu gizlilik politikası taslağı.
- `docs/KVKK_NOTICE.md` — aydınlatma/açık rıza ayrımını koruyan, tamamlanmamış KVKK taslağı.
- `docs/DATA_RETENTION_POLICY.md` — kaynakta görülen saklama davranışları ve operatörce doğrulanacak altyapı süreleri.
- `src/app/privacy/page.tsx` ve `src/components/privacy/privacy-notice.tsx` — TR/EN ön bilgilendirme sayfası; bildirilen isim/e-posta, açık eksik adres ve hukuk incelemesi uyarısı.
- `src/components/landing/kariyol-landing.tsx` ve `src/components/layout/app-shell.tsx` — landing ve uygulama footer'larına `/privacy` bağlantısı.
- `src/__tests__/privacy-notice.test.tsx` — Türkçe/İngilizce taslak, iletişim ve eksik adres görünürlüğü testleri.
- `audit/PRIVACY_COOKIE_AUDIT.md` — geliştirme HMR çerezi bulgusuyla düzeltildi.
- `audit/COMPLETE_PRIVACY_READINESS_REPORT.md` — bu rapor.

`docs/COOKIE_POLICY.md` oluşturulmadı; mevcut ürün kodunda beyan edilecek uygulama cookie kategorisi saptanmadı. Bu, production hosting katmanının çerez üretmediğini kanıtlamaz.

## 7. Test ve doğrulama sonuçları

| Kontrol | Sonuç |
|---|---|
| `npm run test` | **Geçti:** 11 test dosyası, 60 test. AI istek guard'ları ve TR/EN gizlilik bildirimi testleri dâhil. |
| `npm run typecheck` | **Geçti:** `tsc --noEmit`. |
| `npm run lint` | **Geçti:** ESLint uyarısı/hatası yok. `next lint` komutu Next.js 16 için kullanım dışı kalma uyarısı veriyor. |
| Production build | **Geçti:** Next.js 15.5.31 optimized build, izole geçici kopyada; `/privacy` statik rota olarak üretildi ve geçici kopya temizlendi. |
| Yerel uygulama | **Geçti:** `http://localhost:3000/` HTTP 200 ve sayfa açıldı. |
| Aynı-origin AI POST, `consent: false` | **Geçti:** API 403 `CONSENT_REQUIRED` döndürdü; Gemini çağrısı yapılmadı. |
| Aynı-origin `text/plain` AI POST | **Geçti:** API 415 `UNSUPPORTED_MEDIA_TYPE` döndürdü. |
| Farklı Origin / eksik Origin / JSON bozuk / aşırı gövde | **Geçti:** Birim testlerinde reddedildi. |
| Çerez ve kaynak origin gözlemi | **Kısmen:** Dev profilde yalnızca Next HMR `__next_hmr_refresh_hash__` görüldü; gözlenen kaynak origin'i localhost. Geçerli page response'da `Set-Cookie` yoktu. Üretim çalışma zamanı test edilmedi. |
| `/privacy` sayfası ve responsive taşma | **Geçti:** Yerel uygulamada sayfa açıldı; 320, 375, 390, 430, 768 ve 1440 px genişliklerde yatay taşma görülmedi. Bu yalnızca gizlilik sayfası ölçümüdür, uygulamanın tamamına dair responsive sertifikasyon değildir. |
| Gerçek Gemini, barındırma logları, üretim çerezleri, temiz tarayıcı profili, tarayıcı yeniden başlatma | **Test edilmedi.** Gerçek kullanıcı CV'si veya AI sağlayıcıya veri gönderilmedi. |

### İstenen kullanım senaryoları

| Senaryo | Durum |
|---|---|
| İlk ziyaret | Tamamen temiz profil kullanılmadı. Ürün için isteğe bağlı cookie/analitik kategorisi saptanmadı; yerel dev sunucusu Next.js HMR çerezi yazabiliyor. |
| İsteğe bağlı kategorileri reddetme/kabul etme | Uygulamada isteğe bağlı izleme kategorisi yok; bu nedenle bu tercih akışları uygulanmıyor ve banner eklenmedi. |
| Tercihleri sonradan değiştirme / yenileme | Önceki yerel denetimde Türkçe/İngilizce ve açık/koyu tema ayarları değiştirildi ve yenileme sonrası kalıcılığı kontrol edildi; temiz profil veya tam tarayıcı yeniden başlatma yapılmadı. |
| Türkçe/İngilizce ve açık/koyu tema | Önceki yerel tarayıcı denetiminde doğrulandı; mevcut test profili varsayılanlara geri alındı. |
| AI onayı olmadan kullanım | Doğrulandı: yerel POST 403 `CONSENT_REQUIRED`; sağlayıcıya istek gitmedi. |
| AI onayı ile gerçek sağlayıcı çağrısı | Test edilmedi; gerçek CV/AI verisi Google'a gönderilmedi. |
| Mobil görünüm | Cookie banner'ı eklenmedi. Yeni `/privacy` sayfasında 320–430 px arası yatay taşma kontrolü geçti; dokunmatik, klavye ve tüm sayfaların mobil testi yapılmadı. |
| Yerel verileri silme | IndexedDB temizleme ve tema anahtarını kaldırma kodu mevcut; bu denetimde kullanıcı tarayıcı profilindeki veriler silinerek uçtan uca deney yapılmadı. |

## 8. Hukuki kaynaklar ve inceleme başlıkları

- 6698 sayılı Kanun için KVKK'nın resmî [Kanun metni/çevirisi](https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law) incelenmeli. Özellikle m. 4–5, m. 6, m. 8–9, m. 10–12 ve 2024 değişiklikleri işletmeciye uygulanabilir şekilde hukukçu tarafından değerlendirilmeli. Türkçe resmî metin esas alınmalıdır.
- KVKK Kurulunun [veri ihlali bildirimi duyurusu](https://www.kvkk.gov.tr/Icerik/5362/Veri-Ihlali-Bildirimi) ve ilgili güncel Kurul kararları olay planı bakımından doğrulanmalı. Duyurudaki 72 saat yaklaşımı nihai hukuki değerlendirme yerine geçmez.
- Olası m. 9 aktarım mekanizması ve [standart sözleşme portalı](https://standartsozlesme.kvkk.gov.tr/) kullanımı, gerçek taraflar/ülkeler ve güncel mevzuata göre uzman hukukçu tarafından belirlenmeli.
- VERBİS ve 5809 sayılı Kanun kapsamı işletmecinin niteliği ve faaliyetlerine göre ayrıca belirlenmeli; bu denetim kesin kapsam sonucu vermez.

## 9. Yayına çıkmadan önce kapatılacaklar

1. F-01: Gerçek veri sorumlusu ve başvuru kanalıyla aydınlatma/politika taslaklarını tamamlayıp hukukçu incelemesinden geçirin.
2. F-02: Google Gemini ve hosting tarafındaki alıcı, ülke, saklama/alt işleyen ve aktarım mekanizmasını doğrulayın; doğrulama yoksa AI'ı üretimde etkinleştirmeyin.
3. F-05/F-08: Reverse proxy güvenilir IP başlığı, rate limit, log, yedek ve olay müdahale ayarlarını üretim sağlayıcısında doğrulayın.
4. F-06/F-07: İlan URL'si DNS rebind/pinning ve gerçek stream davranışı için ek testleri tamamlayın veya URL getirme özelliğini üretimde devre dışı bırakın.
5. F-09/F-10/F-12: Production CSP/cookie/resource-origin başlıklarını temiz profilde ölçün; gerçek üretim doğrulamasını rapora ekleyin.
6. F-13: VERBİS, 5809 ve kullanıcı başvurularının uygulanabilirliğine dair yazılı hukuk değerlendirmesi alın.
