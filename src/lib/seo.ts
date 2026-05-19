import { Metadata } from "next";
import { siteData } from "./siteData";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export function constructMetadata({
  title = `${siteData.name} | Lewis Center HVAC Experts`,
  description = siteData.description,
  image = "/og-image.jpg",
  url = siteData.website,
}: SEOProps = {}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: siteData.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    alternates: {
      canonical: url,
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: siteData.name,
    image: `${siteData.website}/og-image.jpg`,
    "@id": siteData.website,
    url: siteData.website,
    telephone: siteData.phoneNumeric,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1016 E Orange Rd",
      addressLocality: "Lewis Center",
      addressRegion: "OH",
      postalCode: "43035",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 40.1837096,
      longitude: -83.0039755,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      }
    ],
    sameAs: [
      siteData.socials.facebook,
      siteData.socials.instagram,
      siteData.socials.linkedin,
    ],
  };
}
