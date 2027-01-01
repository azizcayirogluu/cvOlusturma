import { siteUrl } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl.origin}/#organization`,
      name: "Kariyol",
      url: siteUrl.origin,
      logo: `${siteUrl.origin}/favicon.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl.origin}/#website`,
      name: "Kariyol",
      url: siteUrl.origin,
      inLanguage: "tr-TR",
      publisher: { "@id": `${siteUrl.origin}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl.origin}/#application`,
      name: "Kariyol",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteUrl.origin,
      description:
        "Tarayıcıda CV oluşturma, düzenleme, şablonlarda önizleme ve PDF indirme uygulaması.",
      inLanguage: ["tr-TR", "en"],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "TRY",
      },
      featureList: [
        "10 CV şablonu",
        "Canlı A4 önizleme",
        "PDF indirme",
        "JSON yedekleme ve geri yükleme",
        "İsteğe bağlı AI ile CV metni iyileştirme ve analiz",
      ],
      publisher: { "@id": `${siteUrl.origin}/#organization` },
    },
  ],
};

export function HomeStructuredData() {
  const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
