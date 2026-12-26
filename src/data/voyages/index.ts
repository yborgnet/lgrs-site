import type { Voyage } from "./types";
import { georgie } from "./georgie";
import { ouzbekistan } from "./ouzbekistan";
import { armenie } from "./armenie";
import { mediterraneen } from "./mediterraneen";
import { tadjikistan } from "./tadjikistan";

/**
 * Source unique pour la page générale /prochains-voyages/ : chaque entrée
 * dérive dates/durée/pays/massif/année du `Voyage` complet (son bloc
 * `info.fields`), jamais retapés en dur ici — seuls `excerpt`, `cover`,
 * `order` et `zones` restent des choix éditoriaux propres à cette page (pas
 * forcément les mêmes que la homepage), déclarés à la main, exactement comme
 * `toSummary()` dans src/data/carnets/index.ts.
 *
 * Pour ajouter un voyage : créer son fichier de données (voir georgie.ts),
 * l'importer ci-dessous et ajouter une entrée — la page générale se met à
 * jour automatiquement.
 */

export type VoyagePhoto = {
  src: string;
  alt: string;
  /** object-position CSS — même règle que CarnetPhoto : ne pas couper les
   *  sommets, garder les skieurs lisibles, jamais un centrage mécanique. */
  position?: string;
  /** true = pas encore de photo associée à ce voyage côté source (voir
   *  fichiers ouzbekistan.ts/tadjikistan.ts) — bloc placeholder sobre plutôt
   *  qu'une image cassée, jamais une photo choisie au hasard pour combler. */
  placeholder?: boolean;
};

export type VoyageSummary = {
  slug: string;
  title: string;
  /** massif/zone du voyage (masthead.meta[0]) — absent pour un voyage sans
   *  destination fixe (Raid méditerranéen, voir masthead.meta = ["2027"]). */
  subtitle?: string;
  /** Format court "17 — 26 JAN" ou "20 FÉV — 1 MAR", dérivé de
   *  info.fields["Dates"] — jamais retapé à la main (voir formatDateRange). */
  dateLabel: string;
  /** Dates ISO (AAAA-MM-JJ) de départ et de retour, dérivées de
   *  info.fields["Dates"] — servent à la frise de la saison. */
  start?: string;
  end?: string;
  /** "10 jours", dérivé de info.fields["Durée"]. */
  duration?: string;
  /** Absent pour le Raid méditerranéen (destination non fixée — voir
   *  info.fields["Destination"] au lieu de "Pays"). */
  country?: string;
  massif?: string;
  excerpt: string;
  cover: VoyagePhoto;
  year: number | null;
  /** Ordre chronologique de départ (1 = premier départ de la saison) — sert
   *  à la fois au tri et à la numérotation "VOYAGE 0N", jamais recalculé
   *  depuis un filtre. */
  order: number;
  /** Réservé : aucun statut (complet/places disponibles/...) n'existe dans
   *  les données sources actuelles — jamais inventé. */
  status?: string;
  availability?: Voyage["availability"];
  /** Réservé pour un filtrage futur par grande zone — vide pour l'instant,
   *  5 voyages ne justifient pas un filtre (voir brief). */
  zones: string[];
  published: boolean;
  /** Texte complet de info.fields["Dates"] (traduit), pour les options de
   *  dates indiquées entre parenthèses. */
  datesText?: string;
  /** info.fields["Région"], quand le voyage n'a pas de massif unique. */
  region?: string;
  /** Prix en euros, lus dans info.fields (« Prix avec vol », « Prix hors
   *  vol », ou fourchette « Prix ») — jamais saisis deux fois. */
  priceWithFlight?: number;
  priceWithoutFlight?: number;
  priceMin?: number;
  priceMax?: number;
  /** Niveaux sur 5, comptés dans les étoiles de info.fields. */
  levels?: { physique?: number; technique?: number; engagement?: number };
};

function getField(fields: { label: string; value: string }[], label: string): string | undefined {
  return fields.find((f) => f.label === label)?.value;
}

function titleText(title: Voyage["masthead"]["title"]): string {
  return typeof title === "string" ? title : title.desktop;
}

/** Année extraite de masthead.meta (ex. ["PETIT CAUCASE", "2027"]) — jamais
 *  retapée en dur, même logique que extractYear dans carnets/index.ts. */
function extractYear(meta: string[]): number | null {
  const match = meta.join(" ").match(/\d{4}/);
  return match ? Number(match[0]) : null;
}

const MONTHS: Record<string, string> = {
  janvier: "JAN", février: "FÉV", mars: "MAR", avril: "AVR",
  mai: "MAI", juin: "JUIN", juillet: "JUIL", août: "AOÛT",
  septembre: "SEPT", octobre: "OCT", novembre: "NOV", décembre: "DÉC",
};

/** "du dimanche 17 au mardi 26 janvier 2027" -> "17 — 26 JAN"
 *  "du samedi 20 février au lundi 1er mars 2027" -> "20 FÉV — 1 MAR"
 *  Seule source : info.fields["Dates"], jamais une date retapée à la main. */
function formatDateRange(text: string | undefined): string {
  if (!text) return "";
  const monthNames = Object.keys(MONTHS).join("|");
  const pattern = new RegExp(`(\\d{1,2})(?:er)?(?:\\s+(${monthNames}))?`, "gi");
  const matches = [...text.matchAll(pattern)].filter((m) => m[1]);
  if (matches.length < 2) return text;
  const [day1, month1] = [matches[0][1], matches[0][2]];
  const [day2, month2] = [matches[1][1], matches[1][2]];
  const month2Abbr = month2 ? MONTHS[month2.toLowerCase()] : "";
  if (month1) {
    const month1Abbr = MONTHS[month1.toLowerCase()];
    return `${day1} ${month1Abbr} — ${day2} ${month2Abbr}`;
  }
  return `${day1} — ${day2} ${month2Abbr}`;
}

const MONTH_NUM: Record<string, number> = {
  janvier: 1, février: 2, mars: 3, avril: 4, mai: 5, juin: 6,
  juillet: 7, août: 8, septembre: 9, octobre: 10, novembre: 11, décembre: 12,
};

/** "du samedi 20 février au lundi 1er mars 2027" -> { start: "2027-02-20", end: "2027-03-01" } */
function parseDateRange(text: string | undefined): { start?: string; end?: string } {
  if (!text) return {};
  const year = text.match(/\d{4}/)?.[0];
  const monthNames = Object.keys(MONTH_NUM).join("|");
  const m = [...text.matchAll(new RegExp(`(\\d{1,2})(?:er)?(?:\\s+(${monthNames}))?(?!\\d)`, "gi"))].filter((x) => x[1] && x[1].length <= 2);
  if (!year || m.length < 2) return {};
  const month2 = m[1][2] ? MONTH_NUM[m[1][2].toLowerCase()] : undefined;
  const month1 = m[0][2] ? MONTH_NUM[m[0][2].toLowerCase()] : month2;
  if (!month1 || !month2) return {};
  const iso = (mo: number, d: string) => `${year}-${String(mo).padStart(2, "0")}-${d.padStart(2, "0")}`;
  return { start: iso(month1, m[0][1]), end: iso(month2, m[1][1]) };
}

/** "10 jours / 9 nuits, environ 7 jours de ski" -> "10 jours" */
function formatDuration(text: string | undefined): string | undefined {
  const match = text?.match(/^\d+\s*jours?/);
  return match?.[0];
}

/** "3 520 € au départ de Tbilissi (réduction de 550 €)" -> 3520 (premier montant). */
function euros(text: string | undefined): number[] {
  if (!text) return [];
  return [...text.matchAll(/(\d[\d \u00a0\u202f]*)\s*€/g)].map((m) => Number(m[1].replace(/[ \u00a0\u202f]/g, "")));
}

/** "★★★★☆ 4/5" ou "★★★★★" -> 4 ou 5 */
function stars(text: string | undefined): number | undefined {
  if (!text) return undefined;
  const n = (text.match(/★/g) ?? []).length;
  return n || undefined;
}

function toSummary(
  voyage: Voyage,
  opts: { excerpt: string; cover: VoyagePhoto; order: number; zones?: string[]; published?: boolean }
): VoyageSummary {
  const fields = voyage.info.fields;
  return {
    slug: voyage.slug,
    title: titleText(voyage.masthead.title),
    subtitle: voyage.masthead.meta.length > 1 ? voyage.masthead.meta[0] : undefined,
    dateLabel: formatDateRange(getField(fields, "Dates")),
    ...parseDateRange(getField(fields, "Dates")),
    duration: formatDuration(getField(fields, "Durée")),
    country: getField(fields, "Pays"),
    massif: getField(fields, "Massif") ?? getField(fields, "Massifs"),
    region: getField(fields, "Région"),
    excerpt: opts.excerpt,
    cover: opts.cover,
    year: extractYear(voyage.masthead.meta),
    order: opts.order,
    availability: voyage.availability,
    zones: opts.zones ?? [],
    published: opts.published ?? true,
    datesText: getField(fields, "Dates"),
    priceWithFlight: euros(getField(fields, "Prix avec vol"))[0],
    priceWithoutFlight: euros(getField(fields, "Prix hors vol"))[0],
    ...(() => {
      const range = euros(getField(fields, "Prix"));
      return range.length ? { priceMin: Math.min(...range), priceMax: Math.max(...range) } : {};
    })(),
    levels: {
      physique: stars(getField(fields, "Physique")),
      technique: stars(getField(fields, "Technique ski")),
      engagement: stars(getField(fields, "Engagement")),
    },
  };
}

// Couverture Géorgie volontairement distincte de bigPhoto (déjà utilisée
// comme grande photo d'ouverture de cette même page, voir
// src/pages/prochains-voyages/index.astro) pour ne pas répéter deux fois la
// même image sur une seule page.
export const voyages: VoyageSummary[] = [
  toSummary(georgie, {
    order: 1,
    // Repris du texte déjà validé sur l'ancienne page WordPress
    // /prochains-voyages/ (voir méthode, étape 2).
    excerpt:
      "Des volcans du Javakheti aux neiges profondes d'Adjarie et de Gourie, au fil d'une traversée de village en village.",
    cover: {
      src: "/images/georgie-svanetie-2024DSC03959.jpg",
      alt: "Skieur de randonnée sur une arête, massif du Petit Caucase, Géorgie",
      position: "35% 40%",
    },
  }),
  toSummary(ouzbekistan, {
    order: 2,
    excerpt:
      "Exploration du massif du Hissar puis itinérance de village en village, dans un terrain encore peu parcouru à ski.",
    cover: {
      src: "/images/ouzbekistan-hissar.jpg",
      alt: "Montagnes enneigées du massif du Hissar, Ouzbékistan",
      position: "50% 40%",
    },
  }),
  toSummary(armenie, {
    order: 3,
    excerpt:
      "Forêts, hauts plateaux et reliefs volcaniques : une traversée hivernale entre le lac Sevan et le massif de l'Aragats.",
    cover: {
      src: "/images/armenie-ararat-village.jpg",
      alt: "L’Ararat au-dessus d’un village arménien enneigé",
      position: "50% 45%",
    },
  }),
  toSummary(mediterraneen, {
    order: 4,
    excerpt: "Un voyage volontairement ouvert : choisir le massif au dernier moment, là où l'hiver aura le mieux travaillé.",
    cover: {
      src: "/photos/Maroc/maroc-haut-atlas-toubkal-villages-berberes-et-rencontres-06873.jpg",
      alt: "Village berbère de pierre sous la neige, avec un sommet du Haut Atlas en arrière-plan, Maroc",
    },
  }),
  toSummary(tadjikistan, {
    order: 5,
    excerpt: "Villages reculés, hauts cols et terrain d'altitude pour la traversée la plus engagée de la saison.",
    cover: {
      src: "/photos/Tadjikistan/illustration-tadjikistan-montagnes-enneigees.jpg",
      alt: "Montagnes enneigées et grandes vallées du Tadjikistan",
    },
  }),
]
  .filter((v) => v.published)
  .sort((a, b) => a.order - b.order);
