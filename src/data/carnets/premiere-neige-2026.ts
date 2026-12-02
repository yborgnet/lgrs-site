import type { Carnet, CarnetPhoto } from "./types";

/**
 * Billet de terrain (format court, sans carte ni itinéraire) : récit de la
 * newsletter de décembre 2026, texte de Yann repris tel quel (dicté puis
 * retravaillé par lui — ne pas lisser), une seule coquille corrigée
 * (« valdotain » → « valdôtain »).
 *
 * PHOTOS : les 5 photos du dossier Drive « Première neige » (smartphone,
 * 27/11/2026), exportées en 1600 px de large dans
 * public/photos/VDA Premiere neige 2026/. Couleur d'origine sur le site ;
 * la newsletter utilise des versions noir et blanc.
 */

const IMG = "/photos/VDA Premiere neige 2026/";
const p = (file: string, alt: string, position?: string): CarnetPhoto => ({
  src: IMG + file,
  alt,
  width: 1600,
  height: 2133,
  ...(position ? { position } : {}),
});

const aube = p("vallee-aoste-saint-rhemy-montee-a-l-aube.jpg", "À l'aube, un skieur monte seul au-dessus de Saint-Rhémy, crêtes enneigées sous un ciel orangé", "center 72%");
const lueurs = p("vallee-aoste-premieres-lueurs-et-nuage-lenticulaire.jpg", "Premières lueurs roses sur un sommet, nuage lenticulaire au-dessus des crêtes enneigées", "center 35%");
const crete = p("vallee-aoste-crete-enneigee-au-lever-du-jour.jpg", "Crêtes enneigées au lever du jour, Vallée d'Aoste", "center 30%");
const trace = p("vallee-aoste-trace-dans-la-neige-ventee.jpg", "Montée à ski sur une neige travaillée par le vent", "center 60%");
const bivouac = p("vallee-aoste-bivouac-du-fallere-au-matin.jpg", "Aurélien et Thibaut dans le bivouac du Fallère, au soleil du matin", "center 45%");

export const premiereNeige2026: Carnet = {
  slug: "premiere-neige-vallee-aoste-2026",
  seo: {
    title: "Première neige en Vallée d'Aoste : reprise du ski de randonnée",
    description:
      "Billet de terrain d'un guide de haute montagne : reprendre le ski de randonnée en début d'hiver à Saint-Rhémy et au Mont-Fallère, observer le manteau neigeux, dormir en bivouac.",
    ogImage: IMG + "vallee-aoste-saint-rhemy-montee-a-l-aube.jpg",
  },
  masthead: {
    eyebrow: "Billet de terrain",
    title: "VALLÉE D'AOSTE",
    subtitle: "Première neige, piano piano",
    meta: ["Fin novembre 2026", "3 jours de ski", "Saint-Rhémy · Mont-Fallère"],
  },
  openingPhoto: aube,
  intro: {
    heading: "Reprendre contact avec l'élément",
    paragraphs: [
      "C'est jamais facile de s'y remettre. Déjà, il faut rassembler tout le matériel et puis, surtout, il faut sentir la montagne. Et quand on n'y a pas été depuis quelques mois, qu'on n'a pas touché à la neige, qu'on n'a pas senti le manteau neigeux sous les spatules, c'est dur.",
      "C'est dur de se projeter et, évidemment, on a les pires images en tête. Les avalanches, les collègues décédés, les amis qui y sont passés. Mais bien sûr, la montagne, ce n'est pas que ça, heureusement.",
      "Alors il faut y aller piano piano. Reprendre contact avec l'élément, le réapprivoiser.",
    ],
    photo: trace,
  },
  info: {
    label: "Informations",
    fields: [
      { label: "Massif", value: "Vallée d'Aoste, Grand-Saint-Bernard et Mont-Fallère" },
      { label: "Départ", value: "Saint-Rhémy" },
      { label: "Durée", value: "3 jours de ski" },
      { label: "Hébergement", value: "Bivouac non gardé" },
      { label: "Avec", value: "Aurélien et Thibaut" },
    ],
  },
  story: {
    eyebrow: "Le billet",
    toggleLabel: "Trois jours de reprise",
    sections: [
      {
        paragraphs: [
          "Au départ du vieux bourg de Saint-Rhémy, je brasse jusqu'à mi-mollet. La trace est pénible à faire, vraiment. Et toute cette neige, comment elle évolue ? Comment il tient, ce manteau neigeux fraîchement tombé ?",
          "La pente, on va y aller progressivement. D'abord moins de 30°, pour voir, pour sentir, ressentir. Être alerte au moindre bruit, au moindre mouvement. Et puis on va tester de petites contre-pentes, un peu plus raides. Je n'arrête pas de planter le bâton, d'aller collecter un peu de neige avec mes gants pour voir ce qu'il y a dessous. Et puis le regard balaie aussi tous les versants, à la recherche de signes d'activité avalancheuse récente.",
          "En ce début d'hiver, il y a des gueules de baleine un peu partout. Surtout dans les faces exposées au soleil, plutôt aux altitudes modestes. Certaines ont déjà donné lieu à des avalanches de fond. C'est plutôt sur le versant opposé et ça corrobore le bulletin d'avalanche du versant suisse. Puisqu'en Italie, il n'y a pas encore de bulletin.",
        ],
        photos: [lueurs],
      },
      {
        paragraphs: [
          "Au final, on s'est fait trois belles journées de ski avec Aurélien et Thibaut, mes fidèles vignerons champenois. Une première journée à la Testa Crevacol, au-dessus de Saint-Rhémy, et puis deux jours pour aller dormir dans un petit bivouac valdôtain que j'aime tant, dans le massif du Mont-Fallère.",
          "Une première nuit en cabane, bien au frais pour une belle entame de saison !",
        ],
        photos: [bivouac],
      },
    ],
    // Toutes les photos datent du 27/11/2026 (matin au bivouac puis montée) :
    // une seule entrée de rail, pas de découpage par journée inventé.
    storyDays: [
      { day: "27 nov.", route: "Mont-Fallère, au bivouac puis en montée", photos: [lueurs, crete, bivouac, trace] },
    ],
    closingLinks: [
      { label: "Géorgie, à travers le Petit Caucase (17–26 janvier 2027) — il reste une place →", href: "/ski-randonnee-georgie-petit-caucase-2027/" },
      { label: "Ski Med, un raid méditerranéen (5–14 mars 2027) →", href: "/raid-ski-mediterraneen-2027/" },
    ],
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "VALLÉE D'AOSTE",
    subtitle: "Première neige, fin novembre 2026",
    photos: [aube, lueurs, crete, trace, bivouac],
    initialPortfolioCount: 5,
  },
  closing: {
    ctaLabel: "Voir d'autres carnets",
    ctaHref: "/carnets-de-voyage-ski/",
  },
};

export const indexCover = aube;
