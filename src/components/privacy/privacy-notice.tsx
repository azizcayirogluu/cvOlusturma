"use client";

import { ShieldCheck } from "lucide-react";
import { useSettingsStore } from "@/store/settings-store";

const privacyEmail = "azizcayirogluu@gmail.com";

export function PrivacyNotice() {
  const language = useSettingsStore((state) => state.settings.uiLanguage);
  const isTr = language === "tr";

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-brand-teal">
          {isTr ? "Gizlilik ve veri kullanımı" : "Privacy and data use"}
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-primary dark:text-foreground sm:text-4xl">
          {isTr ? "Gizlilik bildirimi" : "Privacy notice"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isTr
            ? "Son güncelleme: 1 Ocak 2027"
            : "Last updated: January 1, 2027"}
        </p>
      </div>

      <div className="mt-8 space-y-8">
        <section className="cvora-card space-y-4 p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold text-foreground">
            {isTr ? "Veri sorumlusu ve iletişim" : "Data controller and contact"}
          </h2>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-medium text-muted-foreground">
                {isTr ? "Veri sorumlusu" : "Data controller"}
              </dt>
              <dd className="mt-1 text-foreground">Aziz ÇAYIROĞLU</dd>
            </div>
            <div>
              <dt className="font-medium text-muted-foreground">
                {isTr ? "Gizlilik başvuru e-postası" : "Privacy contact email"}
              </dt>
              <dd className="mt-1">
                <a
                  className="font-medium text-brand-teal underline underline-offset-4"
                  href={`mailto:${privacyEmail}`}
                >
                  {privacyEmail}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-foreground">
            {isTr ? "Hangi bilgiler işlenir?" : "What information is processed?"}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {isTr
              ? "CV kayıtları ad, iletişim alanları, isteğe bağlı fotoğraf, deneyim, eğitim, yetenekler, projeler ve kullanıcının eklediği serbest metinleri içerebilir. CV'ler ve uygulama tercihleri (arayüz dili, varsayılan CV dili ve tema) bu tarayıcının IndexedDB alanında; tema tercihi ayrıca localStorage'da saklanır. Bu depolama uygulama tarafından ayrıca şifrelenmez."
              : "CV records may contain a name, contact fields, an optional photo, experience, education, skills, projects, and free text. CVs and app preferences (interface language, default CV language, and theme) are stored in this browser's IndexedDB; the theme is also stored in localStorage. The app does not add encryption to this browser storage."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-foreground">
            {isTr ? "Yerel saklama, yedekleme ve silme" : "Local storage, backups, and deletion"}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {isTr
              ? "Kariyol hesabı veya CV bulut senkronizasyonu yoktur. Tarayıcı verileri temizlenirse CV ve ayarlar kaybolabilir. Ayarlar bölümünden yerel verileri temizleyebilir, JSON yedeği alabilir ve yedeği geri yükleyebilirsiniz. İndirilen JSON ve PDF dosyaları cihazınızda kalır; uygulama bunları uzaktan silemez."
              : "Kariyol has no account or CV cloud sync. Clearing browser data may delete CVs and settings. You can clear local data, export a JSON backup, and restore a backup in Settings. Downloaded JSON and PDF files remain on your device and cannot be deleted remotely by the app."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-foreground">
            {isTr ? "İsteğe bağlı AI ve üçüncü taraflar" : "Optional AI and third parties"}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {isTr
              ? "CV oluşturma ve PDF indirme için AI kullanmanız gerekmez. AI özelliğini başlatıp ilgili onay kutusunu seçerseniz, seçtiğiniz CV metinleri ve iş ilanı içeriği Kariyol sunucu API'si üzerinden Google Gemini'ye gönderilir. Yapılandırılmış profil/iletişim alanları mevcut AI isteklerine eklenmez; serbest metin kişisel bilgi içerebilir. İş ilanı URL'si verdiğinizde Kariyol sunucusu bu adrese istek yapabilir; ekran görüntüsü gönderirseniz görsel içeriği AI isteğine dahil edilir."
              : "You do not need AI to create a CV or download a PDF. If you start an AI feature and select its consent checkbox, selected CV text and job-posting content are sent through Kariyol's server API to Google Gemini. Structured profile/contact fields are omitted from current AI requests, but free text may contain personal information. If you provide a job URL, the Kariyol server may fetch it; a submitted screenshot is included in the AI request."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-foreground">
            {isTr ? "Çerezler ve izleme" : "Cookies and tracking"}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {isTr
              ? "Kariyol, ziyaretçi ve sayfa görüntüleme ölçümü için Vercel Analytics kullanır. Bu ölçüm, tarayıcıda yerel saklanan CV verilerinden ayrıdır. Vercel'in veri işleme ve saklama koşulları ile üretimdeki çerez davranışı güncel sağlayıcı belgeleri ve dağıtım ayarlarından ayrıca doğrulanmalıdır."
              : "Kariyol uses Vercel Analytics to measure visitors and page views. This measurement is separate from CV data stored locally in the browser. Vercel's data processing and retention terms, as well as production cookie behavior, must be verified against current provider documentation and deployment settings."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-foreground">
            {isTr ? "Saklama ve başvurular" : "Retention and requests"}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {isTr
              ? "Yerel CV ve ayarlar siz veya tarayıcı silene kadar tutulur. AI hız sınırı IP adresini sunucu sürecinin belleğinde geçici olarak kullanır. Gizlilik taleplerinizi yukarıdaki e-posta adresine iletebilirsiniz."
              : "Local CVs and settings remain until you or the browser deletes them. AI rate limiting temporarily uses the IP address in server-process memory. You can send privacy requests to the email above."}
          </p>
        </section>

        <section className="rounded-xl border border-border bg-card/60 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {isTr
                ? "Veri sorumlusu olarak Kariyol ile ilgili gizlilik ve KVKK taleplerinizi iletişim e-postası üzerinden gönderebilirsiniz."
                : "You can send privacy and KVKK requests concerning Kariyol to the contact email above."}
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
