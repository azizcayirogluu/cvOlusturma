# Kariyol Veri Saklama ve Silme Politikası — Hukuk İncelemesi Taslağı

> **YAYIN ÖNCESİ TASLAK — HUKUKİ GÖRÜŞ DEĞİLDİR.** İşletmeci ve sağlayıcı bilgileri, mevzuattan doğan saklama yükümlülükleri ve gerçek dağıtım günlükleri doğrulanmadan yayımlanamaz. Bu metin hiçbir sağlayıcının silme veya saklama süresini garanti etmez.

**Politika sahibi:** Aziz ÇAYIROĞLU (kullanıcı tarafından bildirilen; hukuki statü doğrulanmalı)  
**Son gözden geçirme:** 1 Ocak 2027  
**Yürürlük tarihi:** `[[GG.AA.YYYY]]`

## 1. Saklama ilkeleri

Kişisel veriler yalnızca belirlenen amaç için gerekli olduğu sürece tutulmalı; süre sonunda veya geçerli silme talebinde, uygulanabilir mevzuat ve teknik kısıtlar dikkate alınarak silinmeli, yok edilmeli veya anonimleştirilmelidir. Her işleme faaliyeti için işletmeci tarafından uygulanabilir süre ve sorumlu belirlenmelidir.

## 2. Teknik saklama envanteri

| Veri | Mevcut yer | Mevcut saklama davranışı | Kullanıcının kontrolü / açık nokta |
|---|---|---|---|
| CV kayıtları ve ayarlar | Tarayıcı IndexedDB (`cvora-db`) | Uygulama veritabanı kullanıcı silene veya tarayıcı verileri temizlenene kadar kalır; tarayıcı politikaları daha erken temizleyebilir. Uygulama düzeyinde şifreleme yoktur. | Tekil CV silme, tüm yerel verileri temizleme, JSON dışa aktarma ve içe aktarma mevcut. |
| Tema tercihi | Tarayıcı `localStorage` (`theme`) ve ayar kaydı | Kullanıcı tercihi değiştirilene veya tarayıcı verisi temizlenene kadar kalır. | Tüm yerel verileri temizleme işlemi tema anahtarını da kaldırır ve görünümü varsayılan sistem temasına döndürür. |
| PDF/JSON indirmeleri | Kullanıcının cihazındaki indirme konumu | Uygulama dışı dosya; uygulama otomatik silme yapmaz. | Kullanıcı dosyayı kendi cihazından yönetir. |
| AI istek içeriği | Kariyol API isteği ve Google Gemini API isteği | Uygulama kodunda kalıcı Kariyol CV veritabanına yazma yoktur; gerçek proxy, erişim/hata günlükleri ve Google saklama davranışı doğrulanmamıştır. | `[[BARINDIRMA VE GOOGLE API SAKLAMA AYARLARI/SÖZLEŞMELERİ DOĞRULANACAK]]`. |
| AI hız sınırlama bilgisi | Sunucu sürecinin belleğindeki Map | IP adresi ve istek zamanları; istek penceresi sona erince/temizlik döngüsünde bellekten kaldırılır. Süreç yeniden başlayınca bellek de kaybolur. | IP'nin kaynağı reverse proxy başlıklarına bağlıdır; sağlayıcı erişim günlüklerinden ayrı bir saklama garantisi değildir. |
| İş ilanı sayfası | Kullanıcı bağlantı gönderdiğinde dış siteye sunucu isteği | Kariyol kodunda ilan içeriğini kalıcı olarak tutan bir depo görünmüyor; hedef sitenin günlükleri ve sağlayıcı ağı bilinmiyor. | Hedef site kendi saklama politikasını uygular. |

## 3. Kullanıcı tarafından silme ve dışa aktarma

1. Kullanıcı tekil CV'yi uygulamadaki silme işlemiyle yerel IndexedDB'den kaldırabilir.
2. Ayarlar bölümündeki “Tüm yerel verileri sil” eylemi CV ve ayar tablolarını temizler; tema tercihi sıfırlanır.
3. Kullanıcı tüm CV ve ayarları JSON olarak dışa aktarabilir, daha sonra desteklenen dosyayı içe aktarabilir.
4. Tarayıcı verilerinin temizlenmesi yerel kayıtları silebilir. Yedek yoksa uygulama bunları sunucudan geri getiremez.
5. Dışa aktarılan JSON ve PDF dosyaları uygulama dışındadır. Kullanıcı bunları cihazından veya yedeklerinden ayrıca silmelidir.
6. Sağlayıcı veya barındırma sisteminde tutulabilecek günlüklerin silinmesi, yerel CV silme işlemiyle otomatik gerçekleştiği varsayılmamalıdır.

## 4. İşletmeci tarafından tamamlanacak takvim

| Sistem / kayıt | Kesin süre ve silme yöntemi | Sorumlu |
|---|---|---|
| Firebase Hosting/CDN, Cloud sunucu ve erişim günlükleri | Firebase projesindeki gerçek bölge, log, CDN/WAF ve saklama ayarlarıyla doğrulanacak | `[[SORUMLU]]` |
| Hata/izleme kayıtları (varsa) | `[[KULLANILAN ARAÇ VE SÜRE; YOKSA “KULLANILMIYOR” OLARAK DOĞRULA]]` | `[[SORUMLU]]` |
| Google Gemini API istekleri ve kötüye kullanım kayıtları | `[[GÜNCEL API ŞARTLARI, BÖLGE VE AYARLAR İLE DOĞRULANACAK]]` | `[[SORUMLU]]` |
| Kullanıcı başvuruları ve olay kayıtları | `[[HUKUKİ YÜKÜMLÜLÜK VE OPERASYONEL İHTİYAÇ İLE BELİRLENECEK]]` | `[[SORUMLU]]` |
| Yedekler ve felaket kurtarma kopyaları | `[[SAĞLAYICI, DÖNGÜ VE SİLME/ÜZERİNE YAZMA SÜRESİ]]` | `[[SORUMLU]]` |

## 5. Yayın öncesi doğrulama

- Bu envanteri üretim altyapısı ve gerçek servis sözleşmeleriyle karşılaştırın.
- Uygulama, reverse proxy, CDN, barındırma, hata izleme ve Google tarafındaki saklama sürelerini kaydedin.
- Yerel silme işlemini tarayıcı depolamasında ve tema anahtarında doğrulayın.
- KVKK saklama ve imha yükümlülüklerini veri sorumlusu özelinde hukuk danışmanına doğrulatın.
- Silme ve ihlal müdahalesi için sorumlu, kayıt ve denetim izi belirleyin.
