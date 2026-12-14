import { createFileRoute } from "@tanstack/react-router";
import { VillaParkPage } from "@/components/VillaParkPage";
import { instagramUrl, mapsUrl } from "@/lib/site";

const productionUrl = import.meta.env["VITE_SITE_URL"] as string | undefined;
const siteUrl = (
  productionUrl || "https://id-preview--591087f6-4cf8-46a8-8e28-774c76a96f4d.lovable.app"
).replace(/\/$/, "");
const socialImage = `${siteUrl}/images/og.png`;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Villa Park Padel",
  url: siteUrl,
  image: socialImage,
  telephone: "+5547991700342",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Dom Bosco, 411",
    addressLocality: "Rio do Sul",
    addressRegion: "SC",
    postalCode: "89160-135",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -27.2129163,
    longitude: -49.6404982,
  },
  sameAs: [instagramUrl, mapsUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "23:00",
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Villa Park Padel | Quadras e Aulas de Padel em Rio do Sul" },
      {
        name: "description",
        content:
          "Jogue padel na Villa Park em Rio do Sul. Três quadras oficiais climatizadas, estacionamento privativo, aulas e torneios. Reserve seu horário pelo WhatsApp.",
      },
      { name: "robots", content: productionUrl ? "index, follow" : "noindex, nofollow" },
      { property: "og:title", content: "Villa Park Padel | Padel em Rio do Sul" },
      {
        property: "og:description",
        content:
          "Sua próxima partida começa aqui. Conheça nossas três quadras climatizadas e reserve seu horário.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: socialImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Villa Park Padel | Padel em Rio do Sul" },
      {
        name: "twitter:description",
        content:
          "Sua próxima partida começa aqui. Conheça nossas três quadras climatizadas e reserve seu horário.",
      },
      { name: "twitter:image", content: socialImage },
    ],
    links: [
      { rel: "canonical", href: siteUrl },
      {
        rel: "preload",
        href: "/fonts/anton-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/dm-sans-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "preload", href: "/images/heromobile.jpg", as: "image", media: "(max-width: 767px)" },
      { rel: "preload", href: "/images/herodesktop.jpg", as: "image", media: "(min-width: 768px)" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  component: VillaParkPage,
});
