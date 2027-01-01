# Kariyol Gizlilik Politikası — Hukuk İncelemesi Taslağı

> **YAYIN ÖNCESİ TASLAK — HUKUKİ GÖRÜŞ DEĞİLDİR.** Köşeli parantezli alanlar gerçek işletmeci tarafından doldurulmalı; resmi adres, işleme şartları, yurt dışı aktarım ve sağlayıcı sözleşmeleri uzman hukukçu tarafından doğrulanmalıdır. Bu metin yayıma hazır değildir.

**Son gözden geçirme:** 1 Ocak 2027  
**Politika sahibi:** Aziz ÇAYIROĞLU (kullanıcı tarafından bildirilen)  
**Yürürlük tarihi:** `[[GG.AA.YYYY]]`

## 1. Veri sorumlusu ve iletişim

Kariyol hizmetinin veri sorumlusu: **Aziz ÇAYIROĞLU** (kullanıcı tarafından bildirilen; hukuki statü ve işletmeci bilgisi doğrulanmalı).  
Resmi/tebligat adresi: Henüz sağlanmadı.  
Gizlilik başvuruları: [azizcayirogluu@gmail.com](mailto:azizcayirogluu@gmail.com)  
Web sitesi ve işletmeci bilgileri: `[[DOĞRULANMIŞ WEB SİTESİ VE İŞLETMECİ BİLGİLERİ]]`

Bu bilgiler doğrulanmadan politika yayımlanmamalıdır.

## 2. Hizmet ve verilerin nerede tutulduğu

Kariyol hesap oluşturmadan CV hazırlamayı destekler. CV kayıtları ve uygulama ayarları, kullanılan tarayıcının IndexedDB alanında tutulur. Tema tercihi ayrıca tarayıcının `localStorage` alanında saklanır. Uygulama kaynak kodunda CV'leri Kariyol hesabına eşitleyen bir bulut CV veritabanı bulunmamaktadır.

Tarayıcı depolaması uygulama tarafından ayrıca şifrelenmez. Cihazı veya tarayıcı profilini kullanan başka kişiler ya da aynı kaynak altında çalışabilen zararlı kod bu verilere erişebilir. Tarayıcı verilerinin silinmesi CV'leri ve ayarları silebilir. Ayarlardan yerel verileri temizleyebilir veya JSON yedeği alıp daha sonra geri yükleyebilirsiniz. İndirilen yedek dosyası uygulamanın denetiminde değildir.

## 3. İşlenen bilgi türleri ve amaçlar

| Bilgi                                                                                                                     | Kaynak ve mevcut teknik kullanım                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CV içeriği: ad, unvan, iletişim alanları, fotoğraf veri adresi, deneyim, eğitim, yetenekler, projeler ve serbest metinler | Kullanıcı tarafından girilir veya JSON yedeğinden içe aktarılır; CV oluşturma, düzenleme, önizleme, yerel saklama ve dışa aktarma için tarayıcıda işlenir.                                                                                                                                                   |
| Uygulama tercihleri: arayüz dili, varsayılan CV dili ve tema                                                              | Tarayıcıda saklanır ve tercihleri uygulamak için kullanılır.                                                                                                                                                                                                                                                 |
| AI isteği içeriği                                                                                                         | Kullanıcı AI özelliğini seçip ilgili onay kontrolünü işaretleyerek gönderdiğinde, seçilen CV bölümleri ve ilgili iş ilanı içeriği Kariyol sunucu API'sinden Google Gemini hizmetine iletilir. Serbest metin kişisel bilgi içerebilir. Yapılandırılmış profil/iletişim alanları mevcut AI yüklerine eklenmez. |
| İş ilanı bağlantısı veya ekran görüntüsü                                                                                  | İş eşleştirme isteğinde kullanıcı sağlarsa işlenir. Bağlantı için Kariyol sunucusu hedef sayfaya istek yapar; PNG, JPEG veya WebP ekran görüntüsü AI isteğiyle iletilebilir.                                                                                                                                 |
| İstek IP adresi                                                                                                           | AI uç noktalarındaki geçici, işlem belleğinde çalışan hız sınırlaması için `x-forwarded-for` veya `x-real-ip` başlığından okunur. Sunucu tarafındaki proxy yapılandırması bu başlıkların güvenilirliğini etkiler.                                                                                            |
| Site kullanım ölçümleri                                                                                                    | Ziyaretçi ve sayfa görüntüleme ölçümü için Vercel Analytics kullanılır. Sağlayıcının işlediği kesin veri alanları, saklama süresi ve işleme konumu güncel sağlayıcı belgeleri ile proje ayarlarından doğrulanmalıdır.                                                                                     |

Bu tablo, gerçek işletmeci tarafından doğrulanacak amaçları ve hukuki işleme şartlarını tek başına belirlemez. Her amaç için uygulanabilir hukuki şart `[[HUKUKÇU TARAFINDAN BELİRLENECEK]]` olarak değerlendirilmelidir.

## 4. İsteğe bağlı AI ve alıcılar

CV düzenleme, saklama, PDF oluşturma ve yedekleme AI kullanmadan çalışır. AI isteği, kullanıcı arayüzündeki ilgili kontrol seçilmeden gönderilmez; sunucu tarafı doğrulama da `consent: true` bekler. Bu kontrol teknik bir gönderim kapısıdır. Tek başına geçerli bir açık rıza, yurt dışı aktarım mekanizması veya başka bir hukuki dayanak bulunduğu sonucunu doğurmaz.

AI isteği Kariyol'un sunucu tarafı API'sinden Google Gemini'ye gider. Google'ın ilgili API ürünü için güncel veri işleme şartları, saklama/eğitim koşulları, işleme yerleri ve alt işleyenleri yayımdan önce kontrol edilmelidir. Sunucu barındırma için Firebase kullanılacaktır; gerçek Firebase proje ayarları, bölgeler, loglar, CDN/WAF davranışı, saklama süreleri ve Google işleme şartları ayrı doğrulanmalıdır.

Site ziyaretçi ve sayfa görüntüleme ölçümü için Vercel Analytics kullanır. Sağlayıcının veri işleme şartları ayrıca doğrulanmalıdır.

Kullanıcı bir iş ilanı URL'si gönderdiğinde, sunucu o URL'ye istek yapabilir. Bu isteğin hedef web sitesi, kendi sunucu günlükleri ve gizlilik uygulamaları bakımından bağımsız bir alıcıdır.

## 5. Yurt dışına aktarım

Google Gemini isteği ve Firebase barındırma altyapısının konumu, gerçek dağıtım ve sağlayıcı ayarlarına bağlıdır; bu kod incelemesinden kesin olarak doğrulanamamıştır. Yurt dışı aktarımın gerçekleşip gerçekleşmediği, uygulanabilir KVKK m. 9 mekanizması ve gerekli sözleşme/bildirim adımları işletmeci ve hukuk danışmanı tarafından doğrulanmadan bu politika yayımlanmamalıdır.

**Doğrulanmış aktarım ülkeleri ve hukuki mekanizma:** `[[HUKUKÇU VE SAĞLAYICI İNCELEMESİ GEREKLİ]]`

## 6. Saklama ve silme

- CV ve ayarlar, kullanıcı bunları uygulama içinden silene veya tarayıcı verilerini temizleyene kadar tarayıcıda kalır; tarayıcı/cihaz politikaları daha erken silinmeye yol açabilir.
- Ayarlardaki yerel verileri temizleme işlemi CV ve ayar kayıtlarını IndexedDB'den siler ve tema tercihini varsayılana döndürür.
- JSON dışa aktarımı kullanıcı cihazına indirilir. Bu dosya uygulama tarafından otomatik silinmez.
- Uygulama kodunda AI istek gövdelerini kalıcı bir Kariyol veritabanına yazan bir özellik bulunmamaktadır. Bununla birlikte barındırma, ağ, hata izleme ve Google hizmeti günlüklerinin varlığı ve saklama süresi dağıtım yapılandırması ile sağlayıcı şartlarına bağlıdır; süreler `[[SAĞLAYICI DOĞRULAMASI GEREKLİ]]` olarak belirtilmelidir.
- IP hız sınırlama kayıtları uygulama sürecinin belleğindedir ve istek penceresi/temizlik döngüsüyle temizlenir; sunucu veya sağlayıcı günlükleri hakkında bu süre geçerli değildir.

Detaylar: [Veri Saklama Politikası](./DATA_RETENTION_POLICY.md).

## 7. Çerezler ve benzeri teknolojiler

Site ziyaretçi ve sayfa görüntüleme ölçümü için Vercel Analytics kullanır. Sağlayıcının işlediği kesin veri alanları, saklama süresi, işleme konumu ve üretimde çerez veya benzeri teknolojilerin kullanımı güncel Vercel belgeleri ve proje ayarlarından doğrulanmalıdır. Uygulama CV ve tercihleri için IndexedDB, tema tercihi için `localStorage` kullanır; bunlar HTTP çerezi değildir. Yerel geliştirme sırasında Next.js HMR istemcisinin `__next_hmr_refresh_hash__` adlı bir geliştirme çerezi yazdığı gözlenmiştir. Yerel saklamanın hukuki değerlendirmesi çerezlerden ayrı yapılmalıdır.

Dağıtım katmanının ekleyebileceği çerez veya izleme teknolojileri kod deposundan doğrulanamaz. Bu nedenle mevcut inceleme tek başına çerez bildirimi gerekip gerekmediği hakkında hukuki sonuç değildir. Yeni bir çerez/izleme kategorisi eklenirse politika ve izin akışı yeniden değerlendirilmelidir.

## 8. Kullanıcı hakları ve başvuru

KVKK kapsamındaki ilgili kişi hakları ve başvuru yöntemi, veri sorumlusu ve gerçek işleme faaliyetleri doğrulanarak yayımdan önce açıklanmalıdır. Başvuru e-postası: [azizcayirogluu@gmail.com](mailto:azizcayirogluu@gmail.com). Başvuruların doğrulanması ve cevap süreleri için süreç: `[[İŞLETMECİ TARAFINDAN TAMAMLANACAK]]`.

Hesap bulunmaması, KVKK kapsamındaki hakları veya işletmecinin yükümlülüklerini kendiliğinden ortadan kaldırmaz. Tarayıcıdaki veriler için kullanıcı Ayarlar sayfasındaki silme ve JSON dışa aktarma/geri yükleme işlevlerini de kullanabilir.

## 9. Güvenlik ve olay yönetimi

Uygulamada bazı güvenlik başlıkları, AI istek doğrulamaları, alan/doğrulama sınırları ve sunucu tarafı API anahtarı kullanımı vardır. Bunlar güvenlik garantisi değildir. IndexedDB için uygulama düzeyinde şifreleme bulunmaz; CSP'de `unsafe-inline` kullanımı sürmektedir; ağ geçidi, barındırma, yedekler ve operasyonel kayıtlar ayrıca incelenmelidir.

Veri ihlali müdahale sorumlusu, bildirim kanalları ve kayıt süreci: `[[OLAY MÜDAHALE PLANI VE SORUMLU KİŞİ]]`. KVKK Kurulunun uygulanabilir bildirim yaklaşımı hukuk danışmanı tarafından doğrulanmalıdır.

## 10. Değişiklikler ve yürürlük

Bu taslak yalnızca gerçek işletmeci ve hukuk danışmanı tarafından doğrulanıp tamamlandıktan sonra yayımlanabilir. Son güncelleme tarihi: `[[GG.AA.YYYY]]`.

## Resmî kaynaklar

- [6698 sayılı Kişisel Verilerin Korunması Kanunu — KVKK](https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law)
- [Kişisel veri ihlali bildirimi — KVKK Kurulu duyurusu](https://www.kvkk.gov.tr/Icerik/5362/Veri-Ihlali-Bildirimi)
- [KVKK standart sözleşme portalı](https://standartsozlesme.kvkk.gov.tr/)
