import { dammastock } from "./dammastock-alpes-uranaises";
import { chateleysine } from "./chateleysine-vallee-aoste";
import type { Topo } from "./types";

/** Tous les topos publiés, dans l'ordre d'affichage de l'index /topos/.
 *  Ski et itinérance seulement : les voies ouvertes sont sur lesgrandesparois.com
 *  (dépôt yborgnet/lesgrandesparois), anciennes adresses redirigées dans astro.config.mjs. */
export const topos: Topo[] = [dammastock, chateleysine];
