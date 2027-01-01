import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { AppProvider } from "@/components/providers/app-provider";
import { isPreviewDeployment, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Ücretsiz CV Hazırlama ve Oluşturma | Kariyol",
    template: "%s | Kariyol",
  },
  description:
    "Ücretsiz CV oluşturun, 10 profesyonel şablonu deneyin ve özgeçmişinizi PDF indirin. Hesap gerekmez; CV'niz varsayılan olarak cihazınızda kalır.",
  applicationName: "Kariyol",
  robots: {
    index: !isPreviewDeployment,
    follow: true,
    googleBot: {
      index: !isPreviewDeployment,
      follow: true,
    },
  },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F7FA" },
    { media: "(prefers-color-scheme: dark)", color: "#0E151D" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <AppProvider>{children}</AppProvider>
        <Analytics />
      </body>
    </html>
  );
}
