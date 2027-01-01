import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PrivacyNotice } from "@/components/privacy/privacy-notice";
import { siteUrl, socialShareImage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gizlilik Bildirimi ve Veri Kullanımı",
  description:
    "Kariyol'da CV verilerinin tarayıcıda saklanması, yerel yedekleme ve isteğe bağlı Google Gemini AI işlemlerinin nasıl çalıştığını öğrenin.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Kariyol",
    url: new URL("/privacy", siteUrl),
    title: "Gizlilik Bildirimi ve Veri Kullanımı | Kariyol",
    description:
      "Kariyol'da CV verilerinin yerel saklanması, yedekleme ve isteğe bağlı AI işlemleri hakkında bilgi.",
    images: [socialShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gizlilik Bildirimi ve Veri Kullanımı | Kariyol",
    description:
      "Kariyol'da CV verilerinin yerel saklanması, yedekleme ve isteğe bağlı AI işlemleri hakkında bilgi.",
    images: [{ url: socialShareImage.url, alt: socialShareImage.alt }],
  },
};

export default function PrivacyPage() {
  return (
    <AppShell>
      <PrivacyNotice />
    </AppShell>
  );
}
