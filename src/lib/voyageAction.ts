/**
 * Le geste proposé à côté de chaque voyage dépend de son statut : demander le
 * programme (places ouvertes), être prévenu (complet), monter un projet
 * similaire (privatisé), dire son intérêt (projet sans date). Toujours un
 * message WhatsApp déjà écrit, que le visiteur relit et envoie lui-même :
 * jamais une réservation.
 */
import type { Lang } from "../i18n/ui";

export type Statut = "ouvert" | "complet" | "prive" | "projet";

const WHATSAPP = "https://wa.me/33689295826";

const TEXTES: Record<Lang, Record<Statut, { label: string; message: string }>> = {
  fr: {
    ouvert: { label: "Demander le programme", message: "Bonjour Yann, le voyage {nom} m'intéresse. Pouvez-vous m'envoyer le programme ?" },
    complet: { label: "Me prévenir si une place se libère", message: "Bonjour Yann, pouvez-vous me prévenir si une place se libère pour le voyage {nom} ?" },
    prive: { label: "Monter un projet similaire", message: "Bonjour Yann, nous aimerions partir entre amis sur un projet similaire à {nom}." },
    projet: { label: "Ça m'intéresse", message: "Bonjour Yann, le projet {nom} m'intéresse. Pouvez-vous me tenir au courant ?" },
  },
  en: {
    ouvert: { label: "Ask for the programme", message: "Hello Yann, I'm interested in the trip {nom}. Could you send me the programme?" },
    complet: { label: "Tell me if a place opens up", message: "Hello Yann, could you let me know if a place opens up on the trip {nom}?" },
    prive: { label: "Plan a similar trip", message: "Hello Yann, we would like to go with friends on a trip similar to {nom}." },
    projet: { label: "I'm interested", message: "Hello Yann, I'm interested in the project {nom}. Could you keep me posted?" },
  },
  it: {
    ouvert: { label: "Chiedere il programma", message: "Buongiorno Yann, il viaggio {nom} mi interessa. Può inviarmi il programma?" },
    complet: { label: "Avvisatemi se si libera un posto", message: "Buongiorno Yann, può avvisarmi se si libera un posto per il viaggio {nom}?" },
    prive: { label: "Creare un progetto simile", message: "Buongiorno Yann, vorremmo partire tra amici per un progetto simile a {nom}." },
    projet: { label: "Mi interessa", message: "Buongiorno Yann, il progetto {nom} mi interessa. Può tenermi aggiornato?" },
  },
};

export function actionVoyage(statut: Statut, nom: string, lang: Lang): { label: string; href: string } {
  const { label, message } = TEXTES[lang][statut];
  return { label, href: `${WHATSAPP}?text=${encodeURIComponent(message.replace("{nom}", nom))}` };
}

/** Demande de fiche technique, depuis le bas d'une fiche voyage. */
export function demandeFiche(nom: string, lang: Lang): string {
  const message = {
    fr: `Bonjour Yann, je souhaite recevoir les informations sur ce voyage : ${nom}.`,
    en: `Hello Yann, I would like to receive the information about this trip: ${nom}.`,
    it: `Buongiorno Yann, vorrei ricevere le informazioni su questo viaggio: ${nom}.`,
  }[lang];
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
