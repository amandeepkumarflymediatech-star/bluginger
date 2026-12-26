import type { Metadata } from "next";
import { BOOKING_URL, GOOGLE_MAPS_URL, SITE_URL, SITE_INFO } from "@/data/site";
import { getBlogBySlug, getFaqsForRoute, getSeoOverride } from "@/lib/cms";

function canonicalForRoute(route: string): string {
  const normalized = route === "/" ? "/" : "/" + route.replace(/^\/+|\/+$/g, "");
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export interface PageSeoConfig {
  route: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  datePublished?: string;
  dateModified?: string;
  breadcrumbs: { name: string; path?: string }[];
}

export const SEO_BY_ROUTE: Record<string, PageSeoConfig> = {
  "/": {
    route: "/",
    title: "Best Indian Restaurant in Canberra | Blu Ginger Indian Restaurant",
    description:
      "Discover the best Indian food in Canberra. Known for authentic flavors, great service, and a dining experience that feels like home. Book your table today!",
    ogImage: "/media/2026/12/IMG_9322-scaled.webp",
    ogImageWidth: 2560,
    ogImageHeight: 1705,
    datePublished: "2026-12-07T08:55:39+00:00",
    dateModified: "2026-12-11T06:39:38+00:00",
    breadcrumbs: [{ name: "Home" }],
  },
  "/about-us": {
    route: "/about-us",
    title: "About Us | Authentic Indian Cuisine Since 2000 | Blu Ginger Canberra",
    description:
      "Learn about Blu Ginger Indian Restaurant's culinary heritage in Canberra City since 2000. Halal-certified meats, clay-tandoor cooking, and warm hospitality.",
    ogImage: "/media/2026/12/awadi-korma-scaled.webp",
    ogImageWidth: 2560,
    ogImageHeight: 1705,
    datePublished: "2026-12-07T09:24:25+00:00",
    dateModified: "2026-12-10T10:30:47+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us" },
    ],
  },
  "/our-menu": {
    route: "/our-menu",
    title:
      "Indian Restaurant in Canberra CBD | Dine-In & Takeaway | Blu Ginger Indian Restaurant",
    description:
      "Blu Ginger Indian menu in Canberra. Signature Railway Goat Curry, Goanese Fish Curry, & veg options. Order takeaway or book your table now",
    ogImage: "/media/2026/12/IMG_9371-scaled.webp",
    ogImageWidth: 2560,
    ogImageHeight: 1705,
    datePublished: "2026-12-07T09:24:54+00:00",
    dateModified: "2026-12-11T06:31:47+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Menu" },
    ],
  },
  "/dinner-a-la-carte": {
    route: "/dinner-a-la-carte",
    title: "Dinner À La Carte | Blu Ginger Indian Restaurant",
    description:
      "Explore Blu Ginger Canberra's Dinner À La Carte menu featuring street food chaat, tandoori grills, Desi Chinese, chef's specials, curries, biryanis, and fresh naan.",
    ogImage: "/media/2026/12/p1edxz4qhsvior9qkaae-scaled.webp",
    datePublished: "2026-12-10T05:17:04+00:00",
    dateModified: "2026-12-15T12:24:48+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Menu", path: "/our-menu" },
      { name: "Dinner À La Carte" },
    ],
  },
  "/lunch-specials": {
    route: "/lunch-specials",
    title: "Lunch Specials | Blu Ginger Indian Restaurant",
    description:
      "Discover Blu Ginger's Canberra CBD Lunch Specials including signature rice bowls, value meals, Express Lunch ($21.90), and The Great Indian Thali ($29.90).",
    ogImage: "/media/2026/12/IMG_9379-scaled.webp",
    datePublished: "2026-12-10T06:48:23+00:00",
    dateModified: "2026-12-15T11:56:30+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Menu", path: "/our-menu" },
      { name: "Lunch Specials" },
    ],
  },
  "/wine-cocktails-drinks": {
    route: "/wine-cocktails-drinks",
    title: "Wine, Cocktails & Drinks | Blu Ginger Indian Restaurant",
    description:
      "Browse Blu Ginger Canberra's wine cellar, Maharaja red list, beers, single malts, signature cocktails, Desi cocktails, and refreshing mocktails.",
    ogImage: "/media/2026/12/16638110730.webp",
    datePublished: "2026-12-10T07:03:20+00:00",
    dateModified: "2026-12-11T09:16:58+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Menu", path: "/our-menu" },
      { name: "Wine, Cocktails & Drinks" },
    ],
  },
  "/banquet-menu": {
    route: "/banquet-menu",
    title: "Banquet Menu | Blu Ginger Indian Restaurant",
    description:
      "Share authentic Indian feasts in Canberra with The Blu Ginger Feast ($55 pp), Signature Feast ($69 pp), Vegetarian Feast ($69 pp), and The Great Indian Banquet ($99.90 pp).",
    ogImage: "/media/2026/12/IMG_9387-scaled.webp",
    datePublished: "2026-12-11T08:48:32+00:00",
    dateModified: "2026-12-11T09:48:19+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Menu", path: "/our-menu" },
      { name: "Banquet Menu" },
    ],
  },
  "/desserts-coffee": {
    route: "/desserts-coffee",
    title: "Desserts & Coffee | Blu Ginger Indian Restaurant",
    description:
      "Indulge in traditional Indian desserts including Gulab Jamun, Rasmalai, Kulfi, and Gajjar Halwa alongside authentic Masala Chai and barista coffee.",
    ogImage: "/media/2026/12/Blu-Ginger-33-1-scaled.webp",
    datePublished: "2026-12-10T07:17:04+00:00",
    dateModified: "2026-12-10T11:38:00+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Menu", path: "/our-menu" },
      { name: "Desserts & Coffee" },
    ],
  },
  "/gallery": {
    route: "/gallery",
    title: "Gallery | Blu Ginger Indian Restaurant",
    description:
      "Explore photos of Blu Ginger Indian Restaurant's signature curries, tandoori grills, interior dining atmosphere, and culinary creations in Canberra City.",
    ogImage: "/media/2026/12/IMG_9371-scaled.webp",
    ogImageWidth: 2560,
    ogImageHeight: 1705,
    datePublished: "2026-12-10T09:57:53+00:00",
    dateModified: "2026-12-10T10:15:14+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Gallery" },
    ],
  },
  "/sister-concerns": {
    route: "/sister-concerns",
    title: "Sister Concerns | Blu Ginger Indian Restaurant",
    description:
      "Discover the Blu Ginger hospitality family including Blu Ginger Express for gourmet takeaway in Canberra CBD and The Grand Pavilion in New South Wales.",
    ogImage: "/media/2026/12/sister-express.webp",
    ogImageWidth: 1024,
    ogImageHeight: 1024,
    datePublished: "2026-12-10T10:13:05+00:00",
    dateModified: "2026-12-10T10:26:58+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Sister Concerns" },
    ],
  },
  "/contact-us": {
    route: "/contact-us",
    title: "Contact Us | Blu Ginger Indian Restaurant",
    description:
      "Find Blu Ginger Indian Restaurant Canberra’s location, phone, and hours. Call to book a table or order delicious Indian food takeaway near you.",
    ogImage: "/media/2026/12/IMG_9213-scaled.webp",
    ogImageWidth: 2560,
    ogImageHeight: 1705,
    datePublished: "2026-12-07T09:26:07+00:00",
    dateModified: "2026-12-10T10:37:21+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us" },
    ],
  },
  "/gifts-cards": {
    route: "/gifts-cards",
    title: "Gift Cards | Blu Ginger Indian Restaurant",
    description:
      "Give the gift of authentic Indian dining in Canberra with a Blu Ginger digital gift card.",
    ogImage: "/media/2026/12/IMG_9322-scaled.webp",
    datePublished: "2026-12-07T09:25:49+00:00",
    dateModified: "2026-12-07T09:25:49+00:00",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Gift Cards" },
    ],
  },
  "/book-a-table": {
    route: "/book-a-table",
    title: "Book a Table | Blu Ginger Indian Restaurant Canberra",
    description:
      "Reserve your table at Blu Ginger Indian Restaurant in Canberra City. Choose indoor or patio seating for lunch or dinner.",
    ogImage: "/media/2026/12/IMG_9273-scaled-e1796641640140.webp",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Book a Table" },
    ],
  },
  "/blog": {
    route: "/blog",
    title: "Blog & Culinary Stories | Blu Ginger Indian Restaurant",
    description:
      "Read stories, chef recipes, seasonal specials, and dining news from Blu Ginger Indian Restaurant in Canberra City.",
    ogImage: "/media/2026/12/IMG_9322-scaled.webp",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog" },
    ],
  },
};

export function buildPageMetadata(route: string): Metadata {
  const cfg = SEO_BY_ROUTE[route] ?? SEO_BY_ROUTE["/"];
  const canonicalUrl = canonicalForRoute(route);
  const ogImageUrl = cfg.ogImage ? `${SITE_URL}${cfg.ogImage}` : undefined;

  return {
    title: cfg.title,
    description: cfg.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      locale: "en_US",
      type: route === "/" ? "website" : "article",
      title: cfg.ogTitle || cfg.title,
      description: cfg.ogDescription || cfg.description,
      url: canonicalUrl,
      siteName: SITE_INFO.name,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              width: cfg.ogImageWidth,
              height: cfg.ogImageHeight,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: cfg.ogTitle || cfg.title,
      description: cfg.ogDescription || cfg.description,
      images: ogImageUrl ? [ogImageUrl] : undefined,
    },
  };
}

export async function buildDynamicPageMetadata(route: string): Promise<Metadata> {
  const base = buildPageMetadata(route);
  const override = await getSeoOverride(route);
  if (!override) return base;

  const canonicalUrl = override.canonical_url || canonicalForRoute(route);
  const rawOgImage = override.og_image || undefined;
  const resolvedOgImage = rawOgImage
    ? rawOgImage.startsWith("http")
      ? rawOgImage
      : `${SITE_URL}${rawOgImage.startsWith("/") ? "" : "/"}${rawOgImage}`
    : undefined;

  const robotsStr = (override.robots || "index, follow").toLowerCase();
  const noindex = robotsStr.includes("noindex");
  const nofollow = robotsStr.includes("nofollow");

  return {
    ...base,
    title: override.title || base.title,
    description: override.description ?? base.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !noindex,
      follow: !nofollow,
      googleBot: {
        index: !noindex,
        follow: !nofollow,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      ...(base.openGraph || {}),
      title: override.og_title || override.title || (base.openGraph?.title as string),
      description:
        override.og_description ||
        override.description ||
        (base.openGraph?.description as string),
      url: canonicalUrl,
      images: resolvedOgImage ? [{ url: resolvedOgImage }] : base.openGraph?.images,
    },
    twitter: {
      ...(base.twitter || {}),
      title: override.og_title || override.title || (base.twitter?.title as string),
      description:
        override.og_description ||
        override.description ||
        (base.twitter?.description as string),
      images: resolvedOgImage ? [resolvedOgImage] : base.twitter?.images,
    },
  };
}

export function buildJsonLd(route: string) {
  const cfg = SEO_BY_ROUTE[route] ?? SEO_BY_ROUTE["/"];
  const pageUrl = canonicalForRoute(route);
  const imageUrl = cfg.ogImage ? `${SITE_URL}${cfg.ogImage}` : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${SITE_URL}/#restaurant`,
        name: SITE_INFO.name,
        url: `${SITE_URL}/`,
        image: [
          `${SITE_URL}/media/2026/12/IMG_9322-scaled.webp`,
          `${SITE_URL}${SITE_INFO.logo}`,
        ],
        logo: `${SITE_URL}${SITE_INFO.logo}`,
        telephone: "+61262472228",
        email: SITE_INFO.email,
        servesCuisine: "Indian",
        priceRange: "$$",
        hasMenu: `${SITE_URL}/our-menu`,
        hasMap: GOOGLE_MAPS_URL,
        acceptsReservations: `${SITE_URL}/book-a-table`,
        potentialAction: {
          "@type": "ReserveAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/book-a-table`,
          },
          result: {
            "@type": "FoodEstablishmentReservation",
            name: "Book a Table at Blu Ginger",
            url: BOOKING_URL,
          },
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -35.27704,
          longitude: 149.13197,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "2/5-21 Genge Street",
          addressLocality: "Canberra City",
          addressRegion: "ACT",
          postalCode: "2601",
          addressCountry: "AU",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
            opens: "12:00",
            closes: "15:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
            opens: "17:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Friday", "Saturday"],
            opens: "12:00",
            closes: "22:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday"],
            opens: "12:00",
            closes: "22:00",
          },
        ],
        sameAs: SITE_INFO.socials.map((s) => s.href),
      },
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: cfg.title,
        description: cfg.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        primaryImageOfPage: imageUrl
          ? { "@type": "ImageObject", url: imageUrl }
          : undefined,
        datePublished: cfg.datePublished,
        dateModified: cfg.dateModified,
        inLanguage: "en-US",
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: cfg.breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.name,
          ...(b.path ? { item: canonicalForRoute(b.path) } : {}),
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_INFO.name,
        inLanguage: "en-US",
      },
    ],
  };
}

export async function buildDynamicHeadSchemas(pathname: string): Promise<unknown[]> {
  const normalized =
    pathname === "/" ? "/" : "/" + pathname.replace(/^\/+|\/+$/g, "");

  const schemas: unknown[] = [];
  const override = await getSeoOverride(normalized);
  const showsFaqSection = normalized === "/" || normalized === "/about-us";
  const faqs = showsFaqSection ? await getFaqsForRoute(normalized) : [];

  // 1. Primary Page / Restaurant / Breadcrumb Graph (or Custom SEO JSON-LD)
  if (override?.json_ld) {
    try {
      schemas.push(JSON.parse(override.json_ld));
    } catch {
      schemas.push(buildJsonLd(normalized));
    }
  } else if (normalized.startsWith("/blog/") && normalized !== "/blog") {
    const slug = normalized.replace(/^\/blog\//, "");
    const post = await getBlogBySlug(slug);
    const base = buildJsonLd("/blog");
    if (post) {
      schemas.push(base);
      schemas.push({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.seo_description || post.excerpt || "",
        author: { "@type": "Person", name: post.author },
        publisher: { "@type": "Organization", name: SITE_INFO.name },
        datePublished: new Date(post.published_at || post.created_at).toISOString(),
        dateModified: new Date(post.updated_at).toISOString(),
        mainEntityOfPage: canonicalForRoute(`/blog/${post.slug}`),
        image: post.featured_image || undefined,
      });
    } else {
      schemas.push(base);
    }
  } else {
    const base = buildJsonLd(normalized);
    if (override) {
      // Reflect dynamic title & description in WebPage node
      const graph = (base as { "@graph": Record<string, unknown>[] })["@graph"];
      const webPage = graph.find((n) => n["@type"] === "WebPage");
      if (webPage) {
        webPage.name = override.title || webPage.name;
        webPage.description = override.description || webPage.description;
      }
    }
    schemas.push(base);
  }

  // 2. Dynamic FAQPage JSON-LD schema rendered inside <head> only on pages that visibly show FAQs
  if (showsFaqSection && faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${canonicalForRoute(normalized)}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}
