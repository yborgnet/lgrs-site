import type { Voyage } from "./types";

// Aucune photo du massif définitif (choisi tardivement selon l'enneigement) :
// photoIntro : Alpes ligures ("ski face à la mer") ; photoInfo : Haut Atlas
// (crêtes enneigées dominant la plaine, aucune mer visible sur la photo).
export const mediterraneen: Voyage = {
  slug: "raid-ski-mediterraneen-2027",
  seo: {
    title: "Raid à ski méditerranéen 2027 | Destination selon la neige",
    description:
      "Un raid à ski itinérant dans les montagnes méditerranéennes, avec destination choisie selon l’enneigement : Haut Atlas, Corse, Pyrénées orientales, Asturies, Abruzzes, Crète, mont Olympe, Durmitor, Prokletije, Bulgarie ou Turquie.",
  },
  masthead: {
    eyebrow: "Voyage à ski de randonnée",
    title: {
      desktop: "SKI MED",
      mobileLines: ["SKI MED"],
    },
    meta: ["RAID À SKI MÉDITERRANÉEN", "2027"],
  },
  description: {
    label: "Description du voyage",
    title: "7 à 8 jours de ski, destination choisie avec l’hiver",
    paragraphs: [
      "<strong>Qui n’a jamais rêvé de skier face à la mer ?</strong>",
      "Les montagnes méditerranéennes offrent ce contraste rare entre neige et horizon marin, mais leur enneigement est trop irrégulier pour figer une destination un an à l’avance. Haut Atlas, Corse, Pyrénées orientales, Asturies, Abruzzes, Crète, mont Olympe, Durmitor, Prokletije, Bulgarie ou Turquie : le massif sera choisi peu avant le départ, là où les conditions seront les meilleures.",
      "Le projet, lui, ne change pas : une vraie itinérance, un territoire à traverser et des habitants à rencontrer.",
    ],
  },
  photoIntro: {
    src: "/photos/Alpes Ligures/italie-alpes-ligures-ski-randonnee-dsc07657-047.jpg",
    alt: "Skieurs de randonnée au-dessus d'une mer de nuages, Alpes ligures, Italie",
  },
  availability: { places: 1, departure: "Départ assuré" },
  info: {
    label: "Informations",
    fields: [
      { label: "Destination", value: "choisie un mois avant le départ, le 4 février, selon les conditions" },
      { label: "Plans préparés", value: "A Corse, B Maroc (Haut Atlas), C Bulgarie (Rila et Pirin), D Turquie, E Pyrénées orientales, F Italie (Abruzzes), G Grèce (Crète, mont Olympe), H Monténégro (Durmitor, Prokletije), I Espagne (Asturies et Picos de Europa)" },
      { label: "Durée", value: "9 jours / 8 nuits, dont environ 7 jours de ski (retour possible le 13 mars)" },
      { label: "Dates", value: "du jeudi 4 au vendredi 12 mars 2027 (arrivée le 3 et retour le 13 possibles en option)" },
      { label: "Forme du voyage", value: "itinérance dans le massif offrant les meilleures conditions" },
      { label: "Hébergements", value: "variables selon la destination : hébergements locaux, refuges, cabanes ou bivouacs" },
      { label: "Participants", value: "5 à 6, plus le guide" },
      { label: "Prix", value: "de 1 500 € à 3 600 € selon la destination" },
      { label: "Physique", value: "★★★☆☆ 3/5" },
      { label: "Technique ski", value: "★★★☆☆ 3/5" },
      { label: "Engagement", value: "★★★☆☆ 3/5" },
      { label: "Encadrant", value: "Yann Borgnet, guide de haute montagne UIAGM" },
    ],
    note: "Ce voyage s’adresse à des skieurs de randonnée très expérimentés, en excellente condition physique, capables de s’adapter à un itinéraire, un climat et une logistique arrêtés tardivement. Le niveau réel sera précisé dès que la destination aura été choisie.",
  },
  photoInfo: {
    src: "/photos/Maroc/maroc-haut-atlas-toubkal-ski-de-randonnee-et-paysage-d-altitude-06386.jpg",
    alt: "Crêtes enneigées du Haut Atlas dominant la plaine au loin, Maroc",
  },
  itinerary: {
    eyebrow: "Destinations possibles",
    title: "Une date fixe. Le meilleur massif du moment.",
    intro:
      "Un mois avant le départ, le 4 février, nous comparerons l’enneigement, la stabilité du manteau neigeux et la météo. Le voyage prendra alors la direction du massif offrant la meilleure combinaison entre qualité du ski, itinérance et présence de la mer. La Corse est le plan A, mais la destination définitive pourra être un autre massif selon les conditions.",
    gpx: "/gpx/corse-alta-strada-2027.gpx",
    mapTitle:
      "Trace indicative de l’Alta Strada en Corse (Cinto et Rotondo) — plan A, la destination définitive dépendra de l’enneigement",
    items: [
      { type: "chapter", label: "Afrique", title: "Des sommets enneigés au-dessus de la Méditerranée" },
      {
        type: "day",
        dayNum: "MAROC",
        title: "Haut Atlas",
        text: "Les plus hauts sommets d’Afrique du Nord, des vallées berbères et de grandes pentes dominant les plaines du sud. Une neige parfois éphémère, mais un décor et une culture de montagne exceptionnels.",
      },
      {
        type: "day",
        dayNum: "ALGÉRIE",
        title: "Kabylie · Djurdjura",
        text: "Une crête calcaire spectaculaire dressée au-dessus de la Méditerranée. Lorsque la neige descend suffisamment bas, le Djurdjura offre un ski rare, sauvage et profondément dépaysant.",
      },
      { type: "chapter", label: "Europe du Sud", title: "Îles, volcans et montagnes maritimes" },
      {
        type: "day",
        dayNum: "ESPAGNE",
        title: "Asturies · cordillère Cantabrique",
        text: "Des reliefs calcaires abrupts, des vallées très vertes et l’océan tout proche. Un terrain compact où la neige maritime peut transformer les sommets en belvédères spectaculaires.",
      },
      {
        type: "day",
        dayNum: "ITALIE",
        title: "Abruzzes · Apennins",
        text: "De vastes plateaux, les hauts reliefs du Gran Sasso et de la Majella, des villages de pierre et l’Adriatique en toile de fond. L’un des ensembles les plus complets pour une itinérance hivernale.",
      },
      {
        type: "day",
        dayNum: "ITALIE",
        highlightLabel: "Volcan",
        title: "Etna · Sicile",
        text: "Skier sur les flancs du plus haut volcan actif d’Europe, entre lave noire, neige et mer Ionienne. Une destination singulière, entièrement dépendante des conditions du moment.",
        variant: "highlight",
      },
      {
        type: "day",
        dayNum: "GRÈCE",
        title: "Crète · Montagnes Blanches et Psiloritis",
        text: "Des massifs calcaires dépassant 2 000 mètres, posés entre mer Égée et mer de Libye. Le ski y est rare et aléatoire, mais le contraste entre plateaux enneigés et rivages est incomparable.",
      },
      {
        type: "day",
        dayNum: "GRÈCE",
        title: "Mont Olympe",
        text: "Le plus haut sommet de Grèce (2 918 m) se dresse directement au-dessus du golfe Thermaïque. Des forêts de pins, puis de grands versants alpins, avec la mer Égée sous les spatules.",
      },
      {
        type: "day",
        dayNum: "FRANCE",
        highlightLabel: "Plan A",
        title: "Corse",
        text: "Des lignes techniques et sauvages dans les massifs du Cinto et du Rotondo, avec la mer visible depuis les sommets. Un véritable raid insulaire lorsque l’enneigement permet les liaisons. Option retenue en priorité : la destination définitive dépendra néanmoins de l’enneigement.",
        variant: "highlight",
      },
      {
        type: "day",
        dayNum: "FRANCE",
        title: "Pyrénées françaises",
        text: "Une solution proche et très variée, depuis les grands reliefs centraux jusqu’aux massifs orientaux ouverts vers la Méditerranée. Le secteur exact sera choisi en fonction de la neige.",
      },
      { type: "chapter", label: "Est", title: "Reliefs alpins et neige venue des mers" },
      {
        type: "day",
        dayNum: "MONTÉNÉGRO",
        title: "Durmitor",
        text: "Un haut plateau calcaire du nord du Monténégro, au-dessus de Žabljak, cerné de sommets de plus de 2 500 mètres et entaillé par le canyon de la Tara. Une neige souvent abondante, et l’Adriatique à une centaine de kilomètres.",
      },
      {
        type: "day",
        dayNum: "TURQUIE",
        title: "Kaçkar",
        text: "Une haute chaîne alpine dominant la mer Noire, réputée pour ses précipitations abondantes, ses villages isolés et ses longues vallées. Un terrain puissant pour une itinérance engagée.",
      },
      {
        type: "day",
        dayNum: "BULGARIE",
        title: "Rila et Pirin",
        text: "Deux massifs alpins des Balkans, faits de cirques, de forêts et de hauts sommets. Une option plus continentale, retenue si elle offre les conditions les plus solides pour construire le raid.",
      },
    ],
    note: "La destination définitive, le parcours, les hébergements et le prix précis seront communiqués dès que les conditions permettront d’arrêter le voyage.",
  },
  birth: {
    title: "Ski méditerranéen",
    paragraphs: [
      "J’aime la neige, parce qu’elle est incertaine et peut nous surprendre. J’aime la neige lorsqu’elle se met à tomber là où on ne l’attend pas, ou lorsque l’on ne l’attend pas.",
      "C’est ainsi que j’avais imaginé il y a quelque temps organiser un voyage à la mi-décembre, incertain dans sa destination jusqu’au dernier moment, pour aller profiter des premières neiges. Un jour peut-être, ce sera « la surprise du Père Neige ».",
      "En ce début d’hiver 2026, les pays méditerranéens ont subi cette double alchimie de froid et de dépressions successives. En dernière minute, j’ai réorganisé mon emploi du temps et proposé un voyage au Maroc.",
      "Départ de Genève au milieu de la nuit, et à midi, nous mangions un tajine dans les rues d’Imlil, ville porte du Toubkal. Il a neigé pendant deux jours, et ce matin, l’ambiance est irréelle. Comme le sera tout le voyage dans ce pays où la neige est rare !",
      "Je veux skier à nouveau dans ces pays, mais impossible d’y planifier des voyages classiques : une date, un itinéraire.",
      "Alors, à défaut d’organiser la surprise du Père Neige cette année, je tente la surprise du Ski Med.",
      "Une date, mais 11 destinations possibles, et un choix un mois avant le départ, le 4 février.",
      "Corse, Pyrénées-Orientales, Asturies en Espagne, Maroc, Abruzzes en Italie, Crète et mont Olympe en Grèce, Durmitor et Prokletije au Monténégro, Bulgarie et Turquie. Sans oublier l’Algérie si un jour la diplomatie se détend et que les visas disparaissent, et le Liban si la guerre cesse pour de bon.",
      "Pour cette année, neuf lignes sont à l’étude :",
      "Plan A : Corse<br>Plan B : Maroc<br>Plan C : Bulgarie<br>Plan D : Turquie<br>Plan E : Pyrénées orientales<br>Plan F : Abruzzes<br>Plan G : Grèce (Crète ou mont Olympe)<br>Plan H : Monténégro (Durmitor ou Prokletije)<br>Plan I : Asturies et Picos de Europa",
    ],
  },
  techCta: {
    span: "RAID À SKI MÉDITERRANÉEN · 2027",
    title: "Recevoir les informations",
    text: "Destination retenue, programme détaillé, prix précis et conditions du voyage.",
    buttonText: "Être informé de la destination",
    buttonHref: "https://wa.me/33689295826",
  },
};
