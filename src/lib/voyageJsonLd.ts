/**
 * Données structurées (schema.org) des voyages : TouristTrip + Offer +
 * encadrant, et ItemList de la saison. Tout est lu dans les fiches
 * (data/voyages) : aucune date ni aucun prix n'est saisi ici.
 */
import type { VoyageSummary } from "../data/voyages/index";
import type { Lang } from "../i18n/ui";

const SITE = "https://lesgrandsraidsaski.com";

export const guide = {
  "@type": "Person",
  name: "Yann Borgnet",
  jobTitle: "Guide de haute montagne UIAGM",
  url: `${SITE}/yann-borgnet-guide-haute-montagne/`,
};

export const marque = {
  "@type": "Organization",
  name: "Les Grands Raids à Ski",
  url: `${SITE}/`,
  founder: guide,
};

function urlVoyage(slug: string, lang: Lang): string {
  return `${SITE}${lang === "fr" ? "" : `/${lang}`}/${slug}/`;
}

function disponibilite(v: VoyageSummary): string {
  const p = v.availability?.places;
  if (p == null) return "https://schema.org/InStock";
  if (p <= 0) return "https://schema.org/SoldOut";
  if (p <= 2) return "https://schema.org/LimitedAvailability";
  return "https://schema.org/InStock";
}

const NOMS: Record<Lang, { avec: string; hors: string }> = {
  fr: { avec: "Prix avec vol", hors: "Prix hors vol" },
  en: { avec: "Price with flights", hors: "Price without flights" },
  it: { avec: "Prezzo con volo", hors: "Prezzo senza volo" },
};

export function voyageJsonLd(v: VoyageSummary, seo: { title: string; description: string; ogImage?: string }, lang: Lang) {
  const url = urlVoyage(v.slug, lang);
  const base = {
    url,
    priceCurrency: "EUR",
    availability: disponibilite(v),
    seller: marque,
    ...(v.start ? { availabilityEnds: v.start } : {}),
  };
  const offers =
    v.priceWithFlight != null
      ? [
          { "@type": "Offer", name: NOMS[lang].avec, price: v.priceWithFlight, ...base },
          ...(v.priceWithoutFlight != null ? [{ "@type": "Offer", name: NOMS[lang].hors, price: v.priceWithoutFlight, ...base }] : []),
        ]
      : v.priceMin != null
        ? { "@type": "AggregateOffer", lowPrice: v.priceMin, highPrice: v.priceMax, ...base }
        : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: seo.title,
    description: seo.description,
    url,
    inLanguage: lang,
    ...(seo.ogImage ? { image: `${SITE}${seo.ogImage}` } : {}),
    touristType: "Skieurs de randonnée autonomes",
    ...(v.start && v.end
      ? {
          subjectOf: {
            "@type": "Event",
            name: seo.title,
            startDate: v.start,
            endDate: v.end,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: { "@type": "Place", name: [v.massif, v.country].filter(Boolean).join(", ") || "Montagnes méditerranéennes" },
            organizer: marque,
            performer: guide,
            maximumAttendeeCapacity: 6,
            ...(offers ? { offers } : {}),
          },
        }
      : {}),
    provider: marque,
    ...(offers ? { offers } : {}),
  };
}

export function itemListJsonLd(voyages: VoyageSummary[], lang: Lang) {
  const publies = voyages.filter((v) => v.published);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: { fr: "Voyages à ski de randonnée 2027", en: "Ski touring trips 2027", it: "Viaggi di scialpinismo 2027" }[lang],
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: publies.length,
    itemListElement: publies.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: urlVoyage(v.slug, lang),
      name: v.country ?? v.title,
    })),
  };
}

/** Tarifs du guide à la journée (page /tarifs/). */
export function tarifsJsonLd(tarifs: { nom: string; prix: number; aPartirDe?: boolean }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Guide de haute montagne UIAGM : ski de randonnée, raids à ski, alpinisme",
    serviceType: "Guide de haute montagne",
    provider: { ...guide, worksFor: marque },
    areaServed: ["Alpes", "Méditerranée", "Caucase", "Asie centrale"],
    url: `${SITE}/tarifs/`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tarifs 2027",
      itemListElement: tarifs.map((t) => ({
        "@type": "Offer",
        name: t.nom,
        description: "Prix de la journée de guide pour 1 client, plus 50 € par client supplémentaire (6 clients au maximum).",
        price: t.prix,
        priceCurrency: "EUR",
        unitText: "jour",
        priceSpecification: { "@type": "UnitPriceSpecification", ...(t.aPartirDe ? { minPrice: t.prix } : { price: t.prix }), priceCurrency: "EUR", unitCode: "DAY", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" } },
      })),
    },
  };
}
