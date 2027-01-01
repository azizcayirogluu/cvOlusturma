const defaultSiteUrl = "https://kariyol.vercel.app";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function getSiteUrl(): URL {
  if (!configuredSiteUrl) {
    return new URL(defaultSiteUrl);
  }

  let url: URL;
  try {
    url = new URL(configuredSiteUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute HTTPS URL.");
  }

  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path.");
  }

  return url;
}

export const siteUrl = getSiteUrl();
export const isPreviewDeployment = process.env.VERCEL_ENV === "preview";
export const socialShareImage = {
  url: "/og-image.png?v=2",
  width: 1200,
  height: 630,
  alt: "Kariyol — ücretsiz CV hazırlama ve oluşturma",
};
