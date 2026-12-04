/** Section Topos — fiches factuelles d'itinéraires (aucun récit).
 *  Chaque texte affiché est un `L` : une valeur par langue, le français fait foi.
 *  Un champ absent ou `null` n'est pas affiché : on n'invente jamais
 *  une cotation, un horaire, un chiffre ou un contact. */
import type { Lang } from "../../i18n/ui";

export type L = Record<Lang, string>;

export type TopoPhoto = {
  src: string;
  alt: L;
  caption: L;
  width: number;
  height: number;
  /** Plan large : affiché en tête de galerie. */
  wide?: boolean;
  /** Variante plus légère (srcset), si la photo en a une. */
  small?: { src: string; width: number };
  /** Cadrage du hero (object-position), si le centre ne convient pas. */
  position?: string;
  /** Langue du texte alternatif et de la légende, s'ils ne sont pas traduits. */
  textLang?: Lang;
};

export type TopoPoint = {
  id: string;
  kind: "depart" | "arrivee" | "refuge" | "hotel" | "bivouac" | "sommet";
  name: string;
  lat: number;
  lon: number;
  ele?: number;
};

export type TopoStage = {
  day: number;
  from: string;
  to: string;
  /** Année du raid dont provient la trace de l'étape. */
  source: string;
  distanceKm: number;
  ascentM: number;
  descentM: number;
  /** Durée réellement enregistrée par la trace, pauses comprises (minutes). */
  recordedMin?: number;
  waypoints: string[];
  keyPassages: L[];
  /** id de l'hébergement de fin d'étape (bloc Hébergements), si nuit. */
  nightId?: string;
};

export type TopoHut = {
  id: string;
  name: string;
  ele: number | null;
  kind: L;
  section?: string;
  places: L | null;
  season: L | null;
  winterRoom: L | null;
  booking: L | null;
  phones: { label: L; value: string }[];
  email: string | null;
  website: string | null;
  lat: number;
  lon: number;
  notes: L[];
  verified: string;
};

/** Catégorie affichée sur les vignettes de l'index et utilisée par ses filtres. */
export type Discipline = "ski" | "alpinisme" | "terrain-aventure" | "grande-voie";
/** Ouverture (première ascension de Yann) ou itinéraire existant redécouvert. */
export type Origin = "ouverture" | "redecouverte";

export type Topo = {
  type?: "traversee";
  discipline: Discipline;
  origin: Origin;
  slug: string;
  updated: string;
  photoHero: TopoPhoto;
  name: L;
  subtitle: L;
  country: L;
  massif: L;
  seo: { title: L; description: L };
  stats: { days: number; distanceKm: number; ascentM: number; descentM: number; highPoint: { name: string; ele: number } };
  facts: { label: L; value: L | null; /** Lien interne (chemin du site, sans base). */ href?: string }[];
  gpx: string;
  points: TopoPoint[];
  profile: [number, number, number][];
  stages: TopoStage[];
  huts: TopoHut[];
  variants: L[];
  gallery: TopoPhoto[];
  recits: { href: string; title: L; meta: L; photo: string }[];
  /** Notes de méthode affichées sous la fiche technique. */
  method: L;
};

/** Longueur d'une voie (glace, mixte, rocher). */
export type Pitch = {
  n: number;
  grade: string;
  lengthM: number;
  text: L | null;
  /** Passage hors longueur à faire avant celle-ci (désescalade, rappels de liaison). */
  before?: L;
};

/** Topo de voie (goulotte, couloir, ligne d'alpinisme) : pas de trace GPX ni d'étapes. */
export type VoieTopo = {
  type: "voie";
  discipline: Discipline;
  origin: Origin;
  slug: string;
  updated: string;
  photoHero?: TopoPhoto;
  /** Photo annotée du tracé (relais, cotations), affichée en grand avant les longueurs. */
  schema?: TopoPhoto;
  name: L;
  subtitle: L;
  country: L;
  massif: L;
  seo: { title: L; description: L };
  summit: { name: string; ele: number };
  /** Hauteur de la voie = somme des longueurs. */
  lengthM: number;
  maxGrade: string;
  openedYear: number;
  facts: { label: L; value: L | null }[];
  pitches: Pitch[];
  descent: L[];
  gallery?: TopoPhoto[];
  /** Nombre de photos de la galerie affichées d'emblée ; les suivantes derrière « Voir toutes les photos ». */
  galleryFeatured?: number;
  /** Schéma manuscrit des ouvreurs, affiché à côté du topo photo, zoomable et téléchargeable. */
  sketch?: { photo: TopoPhoto; filename: string };
  /** Dédicace de la voie, affichée en tête de page. */
  dedication?: L;
  /** Topo personnalisé proposé au téléchargement (chemin sous public/). */
  download?: { src: string; filename: string };
  /** Récit intégral, dans sa langue d'origine, avec les photos placées au fil du texte. */
  recit?: {
    lang: Lang;
    title: string;
    blocks: { paragraphs: string[]; photos?: TopoPhoto[] }[];
    signature: string;
    /** Mention sous le titre (traduction, auteur), à la place de la note de langue par défaut. */
    note?: L;
    article?: { href: string; label: L };
  };
  sources: { href: string; label: L }[];
  method: L;
};

export type AnyTopo = Topo | VoieTopo;
