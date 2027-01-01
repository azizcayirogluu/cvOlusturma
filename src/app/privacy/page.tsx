import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PrivacyNotice } from "@/components/privacy/privacy-notice";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gizlilik Bildirimi ve Veri Kullanımı",
  description:
    "Kariyol'da CV verilerinin tarayıcıda saklanması, yerel yedekleme ve isteğe bağlı Google Gemini AI işlemlerinin nasıl çalıştığını öğrenin.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    url: new URL("/privacy", siteUrl),
    title: "Gizlilik Bildirimi ve Veri Kullanımı | Kariyol",
    description:
      "Kariyol'da CV verilerinin yerel saklanması, yedekleme ve isteğe bağlı AI işlemleri hakkında bilgi.",
  },
  twitter: {
    title: "Gizlilik Bildirimi ve Veri Kullanımı | Kariyol",
    description:
      "Kariyol'da CV verilerinin yerel saklanması, yedekleme ve isteğe bağlı AI işlemleri hakkında bilgi.",
  },
};

export default function PrivacyPage() {
  return (
    <AppShell>
      <PrivacyNotice />
    </AppShell>
  );
}
