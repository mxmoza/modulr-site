import type { Localized } from "@/lib/i18n";
import type { MateriauId } from "./products";

export type Materiau = {
  id: MateriauId;
  nom: string;
  resume: Localized;
  /** Température de déformation approximative, en °C. */
  tempMax: number;
  forces: Localized[];
};

export const materials: Record<MateriauId, Materiau> = {
  asa: {
    id: "asa",
    nom: "ASA",
    resume: {
      fr: "Le plastique de référence pour l'extérieur : il ne jaunit pas au soleil et conserve sa forme à la chaleur.",
      en: "The outdoor plastic: it doesn't yellow in the sun and keeps its shape in the heat.",
    },
    tempMax: 95,
    forces: [
      { fr: "Résiste aux UV", en: "UV resistant" },
      { fr: "Supporte la chaleur estivale", en: "Handles summer sun heat" },
      { fr: "Résiste au sel de déglaçage", en: "Resistant to road salt" },
    ],
  },
  "petg-cf": {
    id: "petg-cf",
    nom: "PETG-CF",
    resume: {
      fr: "PETG chargé de fibre de carbone : plus rigide, avec un fini mat d'aspect carbone.",
      en: "PETG loaded with carbon fiber: stiffer, with a matte finish that reads as carbon.",
    },
    tempMax: 80,
    forces: [
      { fr: "Plus rigide que l'ASA", en: "Stiffer than ASA" },
      { fr: "Fini mat texturé", en: "Textured matte finish" },
      { fr: "Bonne résistance chimique", en: "Good chemical resistance" },
    ],
  },
  "pa-cf": {
    id: "pa-cf",
    nom: "PA-CF",
    resume: {
      fr: "Nylon renforcé de fibre de carbone : notre matériau de prédilection pour le compartiment moteur.",
      en: "Carbon-fiber-reinforced nylon: our material for the engine bay.",
    },
    tempMax: 150,
    forces: [
      { fr: "Résiste à la chaleur sous le capot", en: "Handles under-hood heat" },
      { fr: "Résiste aux impacts de gravier", en: "Resists gravel impacts" },
      { fr: "Très rigide pour son poids", en: "Very stiff for its weight" },
    ],
  },
};
