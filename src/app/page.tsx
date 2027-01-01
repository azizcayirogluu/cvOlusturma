import type { Metadata } from "next";
import { KariyolLanding } from "@/components/landing/kariyol-landing";
import { HomeStructuredData } from "@/components/seo/home-structured-data";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: siteUrl,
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
