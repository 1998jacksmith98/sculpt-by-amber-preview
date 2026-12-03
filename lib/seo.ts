import { site } from "./site";

function getPublicSiteUrl() {
  if (process.env.VERCEL_ENV === "preview" || !process.env.SITE_URL) return;

  const url = new URL(process.env.SITE_URL);
  if (
    url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash ||
    url.username || url.password
  ) {
    throw new Error("SITE_URL must be the canonical HTTPS origin.");
  }
  return url;
}

export const publicSiteUrl = getPublicSiteUrl();

export function getStructuredData() {
  if (!publicSiteUrl) return null;

  const url = publicSiteUrl.href;
  const instructor = `${url}#amber-warne`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: site.name,
        description: site.description,
        inLanguage: "en-GB",
        publisher: { "@id": instructor },
      },
      {
        "@type": "Person",
        "@id": instructor,
        name: "Amber Warne",
        url,
        image: new URL("/images/amber-warne.webp", url).href,
        jobTitle: "Pilates Instructor",
        knowsAbout: ["Reformer Pilates", "Mat Pilates"],
        sameAs: [site.instagram, site.tiktok],
      },
      {
        "@type": "Service",
        name: "Reformer Pilates with Amber Warne",
        url: `${url}#classes`,
        provider: { "@id": instructor },
        areaServed: { "@type": "Place", name: "Beckenham, South London" },
      },
    ],
  };
}
