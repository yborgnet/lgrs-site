/** Voyages 2027 réservés à des groupes déjà constitués : pas de page, pas de
 *  prix public. Seule source de leurs dates (frise de la saison et tableau
 *  « Calendrier et tarifs »). */
export type VoyagePrive = {
  slug: string;
  name: { fr: string; en: string; it: string };
  sub: { fr: string; en: string; it: string };
  start: string;
  end: string;
  /** Clé du repère dans seasonMap.points. */
  point: "silvretta" | "travalpes" | "alta" | "svalbard";
  label: "right" | "below";
  country: string;
};

export const voyagesPrives: VoyagePrive[] = [
  {
    slug: "prive-autriche",
    name: { fr: "Autriche", en: "Austria", it: "Austria" },
    sub: { fr: "Rätikon–Silvretta", en: "Rätikon–Silvretta", it: "Rätikon–Silvretta" },
    start: "2027-03-26", end: "2027-03-31",
    point: "silvretta", label: "right", country: "autriche",
  },
  {
    slug: "prive-traversee-des-alpes",
    name: { fr: "Traversée des Alpes", en: "Alps traverse", it: "Traversata delle Alpi" },
    sub: { fr: "Bonneval-sur-Arc → Courmayeur", en: "Bonneval-sur-Arc → Courmayeur", it: "Bonneval-sur-Arc → Courmayeur" },
    start: "2027-04-03", end: "2027-04-09",
    point: "travalpes", label: "below", country: "",
  },
  {
    slug: "prive-finnmark",
    name: { fr: "Finnmark", en: "Finnmark", it: "Finnmark" },
    sub: { fr: "Norvège · Alta", en: "Norway · Alta", it: "Norvegia · Alta" },
    start: "2027-04-10", end: "2027-04-18",
    point: "alta", label: "right", country: "norvege-finnmark",
  },
  {
    slug: "prive-svalbard",
    name: { fr: "Svalbard", en: "Svalbard", it: "Svalbard" },
    sub: { fr: "Norvège · Longyearbyen", en: "Norway · Longyearbyen", it: "Norvegia · Longyearbyen" },
    start: "2027-05-15", end: "2027-05-22",
    point: "svalbard", label: "right", country: "norvege-svalbard",
  },
];
