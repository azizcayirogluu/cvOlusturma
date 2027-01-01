import type { Metadata } from "next";
import { KariyolLanding } from "@/components/landing/kariyol-landing";
import { HomeStructuredData } from "@/components/seo/home-structured-data";
import { siteUrl, socialShareImage } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Kariyol",
    url: siteUrl,
    title: "Ücretsiz CV Hazırlama ve Oluşturma | Kariyol",
    description:
      "Ücretsiz CV oluşturun, profesyonel şablonlarda düzenleyin ve PDF indirin. Hesap gerekmez; CV'niz varsayılan olarak cihazınızda saklanır.",
    images: [socialShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ücretsiz CV Hazırlama ve Oluşturma | Kariyol",
    description:
      "Ücretsiz CV oluşturun, profesyonel şablonlarda düzenleyin ve PDF indirin.",
    images: [{ url: socialShareImage.url, alt: socialShareImage.alt }],
  },
};

export default function HomePage() {
  return (
    <>
      <HomeStructuredData />
      <KariyolLanding />
    </>
  );
}
