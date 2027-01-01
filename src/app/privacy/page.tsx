import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PrivacyNotice } from "@/components/privacy/privacy-notice";

export const metadata: Metadata = {
  title: "Gizlilik bildirimi | Privacy notice — Kariyol",
  description: "Kariyol gizlilik bildirimi / privacy notice.",
};

export default function PrivacyPage() {
  return (
    <AppShell>
      <PrivacyNotice />
    </AppShell>
  );
}
