# Kariyol KVKK Aydınlatma Metni — Hukuk İncelemesi Taslağı

> **YAYIN ÖNCESİ TASLAK — HUKUKİ GÖRÜŞ DEĞİLDİR.** Bu metin 6698 sayılı Kanun kapsamında yayıma hazır bir aydınlatma metni değildir. Veri sorumlusu, iletişim kanalı, her işleme faaliyeti için hukuki şart, alıcı grubu, saklama süresi ve olası yurt dışı aktarım mekanizması gerçek işletmeci ve uzman hukukçu tarafından tamamlanıp doğrulanmalıdır.

**Veri sorumlusu:** Aziz ÇAYIROĞLU (kullanıcı tarafından bildirilen; hukuki statü ve işletmeci bilgisi doğrulanmalı)  
**Resmi/tebligat adresi:** Henüz sağlanmadı.  
**Başvuru e-postası:** [azizcayirogluu@gmail.com](mailto:azizcayirogluu@gmail.com)  
**Son gözden geçirme:** 1 Ocak 2027

## 1. İşlenen kişisel veri kategorileri

Hizmetin kullanıcı tarafından nasıl kullanıldığına bağlı olarak aşağıdaki bilgiler işlenebilir:

- **Kimlik ve özgeçmiş bilgileri:** Kullanıcının CV'ye yazdığı ad-soyad, unvan, deneyim, eğitim, beceri ve diğer CV alanları.
- **İletişim bilgileri:** Kullanıcının CV'ye girmeyi tercih ettiği e-posta, telefon, konum, web sitesi ve sosyal profil adresleri.
- **Görsel ve serbest metin:** CV fotoğrafı veri adresi, açıklamalar, iş ilanı metni ve kullanıcı tarafından girilen diğer içerikler.
- **Kullanıcı tercihleri:** Arayüz dili, CV dili ve tema seçimi.
- **İşlem güvenliği bilgisi:** AI uç noktalarında hız sınırlaması amacıyla geçici kullanılan IP adresi ve istek zamanları.
- **Site kullanım ölçümleri:** Ziyaretçi ve sayfa görüntüleme ölçümü için Vercel Analytics kullanılır; sağlayıcının işlediği veri alanları ve saklama koşulları doğrulanmalıdır.

Kullanıcı CV serbest metinlerine özel nitelikli kişisel veri ekleyebilir; uygulama bu tür bilgileri otomatik olarak tespit edip ayıklamayı garanti etmez. Kullanıcı, gerekli olmayan hassas bilgileri eklememelidir.

## 2. Toplama yöntemi ve işleme amaçları

Veriler, kullanıcı tarafından web uygulamasına girilerek veya JSON yedeği içe aktarılıp tarayıcıda otomatik yollarla elde edilir. Uygulamanın mevcut teknik akışlarına göre olası amaçlar:

1. CV oluşturma, düzenleme, canlı önizleme ve PDF çıktısı sağlama.
2. CV ve ayarları kullanıcının tarayıcısında saklama; JSON yedeği alma ve geri yükleme.
3. Kullanıcı ayrıca AI işlevini başlatırsa, seçilen CV metinlerini yeniden yazma, analiz etme veya iş ilanıyla karşılaştırma.
4. Kullanıcı URL ile iş eşleştirmesi başlatırsa, ilgili ilan sayfasından metin almaya çalışma.
5. AI uç noktalarındaki kötüye kullanımı sınırlamak için istek sayısını geçici olarak kontrol etme.
6. Site ziyaretlerini ve sayfa görüntülemelerini ölçme.

İşletmeci, her amaç için geçerli hukuki işleme şartını ve amaçların gerçekten işletmeci tarafından yürütülüp yürütülmediğini ayrı ayrı belirlemelidir: `[[AMAÇ / KANUNİ ŞART EŞLEŞMESİ — HUKUKÇU TAMAMLAYACAK]]`. Bu taslak herhangi bir hukuki şartı varsaymaz.

## 3. Saklama ve bulut akışı

CV ve uygulama tercihleri tarayıcı IndexedDB'sinde; tema tercihi tarayıcı `localStorage` alanında tutulur. Kaynak kodunda hesap, Kariyol bulut CV veritabanı veya CV bulut senkronizasyonu bulunmamaktadır. Tarayıcı verileri temizlenirse CV ve ayarlar kaybolabilir; kullanıcı JSON yedeği alabilir.

AI isteğinde seçilen CV içeriği ve ilgili iş ilanı verisi önce Kariyol sunucu API'sine, oradan Google Gemini hizmetine gönderilir. AI kullanımının teknik gönderim kontrolü ayrı bir kullanıcı onayı gerektirir. E-posta, telefon ve yapılandırılmış profil alanları mevcut AI isteklerinde gönderilmez; serbest metinlerde kişisel bilgi bulunabilir. İş ilanı URL'si verilirse Kariyol sunucusu bu URL'ye ayrıca istek yapabilir.

## 4. Alıcılar ve yurt dışına aktarım

Muhtemel alıcı grupları:

- Google Gemini API sağlayıcısı (`[[SÖZLEŞME YAPAN GOOGLE TÜZEL KİŞİSİ, API ÜRÜNÜ VE İŞLEME ŞARTLARI DOĞRULANACAK]]`), yalnızca kullanıcı AI isteği gönderdiğinde.
- Vercel Analytics sağlayıcısı (`[[SÖZLEŞME YAPAN VERİ SORUMLUSU/SAĞLAYICI, İŞLEME ŞARTLARI VE ÜLKE DOĞRULANACAK]]`), site ziyaret ve sayfa görüntüleme ölçümleri için.
- `[[BARINDIRMA, AĞ, GÜVENLİK, E-POSTA VE DİĞER SAĞLAYICILAR; ROLLER VE SÖZLEŞMELER DOĞRULANACAK]]`.
- Kullanıcı iş ilanı URL'si sağladığında ilgili hedef web sitesi.

Sağlayıcıların ülkeleri, alt işleyenleri ve yurt dışı aktarım olup olmadığı dağıtım ve sözleşme belgeleriyle belirlenmelidir. KVKK m. 9 kapsamında uygun aktarım mekanizması: `[[HUKUKÇU TARAFINDAN BELİRLENECEK; MEKANİZMA VE GEREKLER DOĞRULANMADAN YAYIMLANMAMALI]]`.

## 5. Saklama süreleri

Tarayıcıdaki CV ve tercihler, kullanıcı silene veya tarayıcı depolaması temizlenene kadar yerel olarak tutulur. AI isteklerinin, barındırma günlüklerinin ve sağlayıcı günlüklerinin saklama süreleri bu kod incelemesinden doğrulanamamıştır:

| Veri / kayıt | Süre |
|---|---|
| IndexedDB CV ve ayarları | Kullanıcı veya tarayıcı tarafından silinene kadar; tarayıcı daha erken silebilir. |
| İndirilen JSON yedeği/PDF | Kullanıcının cihazında; kullanıcı yönetir. |
| AI uç noktası hız sınırlama IP/zaman kayıtları | Uygulama sürecinin belleğinde, yapılandırılmış istek penceresi ve temizlik döngüsü ile sınırlı. |
| Vercel Analytics ölçüm verileri | Sağlayıcı ve proje ayarlarından doğrulanacak. |
| Firebase barındırma/ağ günlükleri ve Google API kayıtları | Firebase/Google proje, sözleşme ve saklama ayarlarına göre tamamlanacak. |

Bu süreler, işletmecinin hukuki saklama yükümlülükleri doğrulanarak güncellenmelidir.

## 6. İlgili kişi hakları ve başvuru

İlgili kişi, 6698 sayılı Kanun m. 11 kapsamındaki haklarına ilişkin başvuruyu aşağıdaki kanaldan iletebilir:

- Başvuru yöntemi: [azizcayirogluu@gmail.com](mailto:azizcayirogluu@gmail.com); başvuruların doğrulanması ve yanıt süreci henüz tanımlanmadı.
- Veri sorumlusu adresi: Henüz sağlanmadı.

Başvuruların kimlik doğrulaması, yanıt süreci ve ücretlendirme koşulları gerçek işletmeci tarafından mevzuat ve güncel Kurul kararlarına göre tamamlanmalıdır. Yerel CV'leri uygulama içinden silmek, üçüncü taraf sağlayıcı kayıtlarının silinmesi talebiyle aynı işlem değildir.

## 7. Aydınlatma ve açık rıza ayrımı

Bu metin aydınlatma amacı taşır; açık rıza metni değildir. AI ekranındaki teknik onay, ilgili verinin sağlayıcıya gönderilmesini kullanıcı tarafından başlatmayı sağlar. Bunun KVKK bakımından açık rıza sayılıp sayılmadığı, hangi işleme şartına dayandığı ve yurt dışı aktarım koşullarını karşılayıp karşılamadığı hukukçu tarafından ayrıca değerlendirilmelidir. AI kullanımı temel CV oluşturma ve PDF işlevleri için zorunlu değildir.

## 8. Yayın öncesi tamamlanacak alanlar

- Veri sorumlusu unvanı ve iletişim bilgileri.
- İşleme amaçları ile her amaç için geçerli hukuki şartın eşleştirilmesi.
- Google ve diğer sağlayıcıların tüzel kişilikleri, ülkeleri, sözleşmeleri ve saklama/alt işleyen ayrıntıları.
- Yurt dışı aktarım durumu ve uygulanabilir m. 9 mekanizması.
- Barındırma günlükleri, erişim kayıtları, yedekler ve saklama süreleri.
- VERBİS yükümlülüğünün işletmeci özelinde değerlendirilmesi.
- İlgili kişi başvurularının alınması, doğrulanması ve yanıtlanması için operasyonel süreç.

## Resmî kaynak

- [6698 sayılı Kişisel Verilerin Korunması Kanunu — KVKK](https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law)
