import type { Metadata, Viewport } from "next";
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
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Kariyol",
    title: "Ücretsiz CV Hazırlama ve Oluşturma | Kariyol",
    description:
      "Ücretsiz CV oluşturun, profesyonel şablonlarda düzenleyin ve PDF indirin. Hesap gerekmez; CV'niz varsayılan olarak cihazınızda saklanır.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kariyol — ücretsiz CV hazırlama ve oluşturma",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ücretsiz CV Hazırlama ve Oluşturma | Kariyol",
    description:
      "Ücretsiz CV oluşturun, profesyonel şablonlarda düzenleyin ve PDF indirin.",
    images: [
      {
        url: "/og-image.png",
        alt: "Kariyol — ücretsiz CV hazırlama ve oluşturma",
      },
    ],
  },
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
      </body>
    </html>
  );
}
