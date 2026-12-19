/**
 * CATALOGUE — la seule source de vérité pour les produits.
 *
 * Pour ajouter un produit : copie une entrée existante, change l'id, le slug
 * et les textes, puis ajoute tes images dans /public/images/products/.
 * Le sélecteur de véhicule, la page produit, le sitemap, le panier et le paiement
 * se mettent à jour tout seuls.
 *
 * Les prix sont en dollars canadiens (CAD), avant taxes.
 */
import type { Localized } from "@/lib/i18n";

export type Categorie = "plaques" | "grilles" | "sur-mesure";
export type Statut = "disponible" | "sur-commande" | "bientôt";
export type MateriauId = "asa" | "petg-cf" | "pa-cf";

export type OptionVariante = {
  id: string;
  label: Localized;
  /** Montant ajouté au prix de base, en CAD. */
  prixDelta?: number;
  /** Couleur affichée dans la pastille (sélecteur de couleur). */
  pastille?: string;
};

export type Variante = {
  id: string;
  label: Localized;
  options: OptionVariante[];
};

export type Vehicule = {
  marque: string;
  modele: string;
  /** Années incluses, de la première à la dernière. */
  annees: [number, number];
};

export type Product = {
  id: string;
  slug: string;
  nom: Localized;
  categorie: Categorie;
  /** Prix de base en CAD. `null` = prix sur soumission. */
  prix: number | null;
  /** Affiche « À partir de » devant le prix. */
  prixAPartirDe?: boolean;
  descriptionCourte: Localized;
  descriptionLongue: Localized;
  caracteristiques: Localized[];
  materiaux: MateriauId[];
  variantes: Variante[];
  /** "universel" = s'installe sur tous les véhicules. */
  vehiculesCompatibles: Vehicule[] | "universel";
  /** Chemins dans /public. La première image sert de vignette. */
  images: string[];
  /** Fichier .glb dans /public/models. Affiché seulement s'il existe. */
  modele3d?: string;
  statut: Statut;
  /** Cotes affichées dans le cartouche technique de la fiche. */
  cotes?: { label: Localized; valeur: string }[];
  vedette?: boolean;
};

export const products: Product[] = [
  {
    id: "MDL-PL-01",
    slug: "support-plaque-aimante",
    nom: {
      fr: "Support de plaque aimanté à retrait rapide",
      en: "Quick-release magnetic plate mount",
    },
    categorie: "plaques",
    prix: 59.99,
    descriptionCourte: {
      fr: "La plaque se retire et se replace en quelques secondes, sans outil. Idéal pour les séances photo, les expositions automobiles et le lave-auto.",
      en: "The plate comes off and goes back on in seconds, with no tools. Ideal for photo shoots, car shows and the car wash.",
    },
    descriptionLongue: {
      fr: "Une base se visse dans les trous de plaque existants (ou sur le pare-chocs) et un cadre vient s'y coller grâce à des aimants néodyme encastrés dans la pièce. Pour une photo ou un événement, la plaque se retire d'un geste et se recentre d'elle-même à la remise en place. L'option verrou prévient le vol : sans la goupille ou la vis dissimulée, le cadre reste solidaire de la base. Fabriqué en ASA, un plastique qui résiste au soleil, à la chaleur estivale et au sel de déglaçage.",
      en: "A base screws into your existing plate holes (or onto the bumper) and a frame snaps onto it with neodymium magnets embedded in the part. For a photo or a meet, pull the plate and it comes off. Put it back and it centers itself. The lock option stops anyone from walking away with it: without the pin or the hidden screw, the frame stays put. Printed in ASA, a plastic that handles sun, summer heat and winter salt.",
    },
    caracteristiques: [
      { fr: "Retrait et remise en place sans outil", en: "Tool-free removal and refit" },
      { fr: "Aimants néodyme N52 encastrés, invisibles une fois installé", en: "Embedded N52 neodymium magnets, hidden once installed" },
      { fr: "Format nord-américain : 12 × 6 po (305 × 152 mm)", en: "North American format: 12 × 6 in (305 × 152 mm)" },
      { fr: "Se fixe dans les trous de plaque existants", en: "Mounts in your existing plate holes" },
      { fr: "Option verrou antivol : goupille ou vis cachée", en: "Anti-theft lock option: pin or hidden screw" },
    ],
    materiaux: ["asa", "petg-cf"],
    variantes: [
      {
        id: "position",
        label: { fr: "Position", en: "Position" },
        options: [
          { id: "arriere", label: { fr: "Arrière", en: "Rear" } },
          { id: "avant", label: { fr: "Avant", en: "Front" } },
          { id: "paire", label: { fr: "Paire avant + arrière", en: "Front + rear pair" }, prixDelta: 49.99 },
        ],
      },
      {
        id: "couleur",
        label: { fr: "Couleur", en: "Color" },
        options: [
          { id: "noir-mat", label: { fr: "Noir mat", en: "Matte black" }, pastille: "#151517" },
          { id: "gris", label: { fr: "Gris acier", en: "Steel grey" }, pastille: "#55555c" },
          { id: "carbone", label: { fr: "Fini carbone", en: "Carbon finish" }, pastille: "repeating-linear-gradient(45deg,#1b1b1f 0 3px,#2c2c33 3px 6px)", prixDelta: 8 },
          { id: "custom", label: { fr: "Couleur personnalisée (à préciser en commentaire)", en: "Custom color (add it in the notes)" }, pastille: "conic-gradient(#8b5cf6,#e5e7eb,#2e2e33,#8b5cf6)", prixDelta: 10 },
        ],
      },
      {
        id: "verrou",
        label: { fr: "Verrou antivol", en: "Anti-theft lock" },
        options: [
          { id: "aucun", label: { fr: "Sans verrou", en: "No lock" } },
          { id: "goupille", label: { fr: "Goupille", en: "Pin" }, prixDelta: 12 },
          { id: "vis-cachee", label: { fr: "Vis cachée", en: "Hidden screw" }, prixDelta: 15 },
        ],
      },
      {
        id: "materiau",
        label: { fr: "Matériau", en: "Material" },
        options: [
          { id: "asa", label: { fr: "ASA", en: "ASA" } },
          { id: "petg-cf", label: { fr: "PETG-CF (fibre de carbone)", en: "PETG-CF (carbon fiber)" }, prixDelta: 10 },
        ],
      },
    ],
    vehiculesCompatibles: "universel",
    images: [
      "/images/products/support-plaque-aimante-01.svg",
      "/images/products/support-plaque-aimante-02.svg",
      "/images/products/support-plaque-aimante-03.svg",
    ],
    modele3d: "/models/support-plaque-aimante.glb",
    statut: "disponible",
    cotes: [
      { label: { fr: "Plaque", en: "Plate" }, valeur: "305 × 152 mm" },
      { label: { fr: "Épaisseur montée", en: "Mounted depth" }, valeur: "14 mm" },
      { label: { fr: "Aimants", en: "Magnets" }, valeur: "6 × N52" },
    ],
    vedette: true,
  },
  {
    id: "MDL-GR-01",
    slug: "grille-conduit-air",
    nom: {
      fr: "Grille avant à conduit d'air",
      en: "Ducted front grille",
    },
    categorie: "grilles",
    prix: 249,
    prixAPartirDe: true,
    descriptionCourte: {
      fr: "Une calandre conçue pour votre véhicule, dotée d'un conduit inférieur qui dirige davantage d'air frais vers l'admission ou le refroidisseur intermédiaire.",
      en: "A grille designed for your vehicle, with a lower duct that brings more fresh air to your intake or intercooler.",
    },
    descriptionLongue: {
      fr: "La grille (ou l'insert) est conçue à partir des cotes exactes de votre modèle et se fixe sur les points d'ancrage d'origine. Dans sa partie inférieure, une ouverture et un conduit canalisent l'air vers l'admission ou le refroidisseur intermédiaire, plutôt que de le laisser se perdre derrière le pare-chocs. Elle est conçue pour amener plus d'air frais vers votre admission. Nous n'annonçons aucun gain de puissance chiffré : le résultat dépend de votre configuration. Fabriquée en ASA ou en nylon renforcé de fibre de carbone (PA-CF) pour résister à la chaleur du compartiment moteur et aux projections de gravier.",
      en: "We start from your exact model's dimensions to design a grille (or insert) that bolts to the factory mounting points. At the bottom, an opening and a duct channel air toward your intake or intercooler instead of letting it spill behind the bumper. It's designed to bring more fresh air to your intake. We don't promise a horsepower number: that depends on your setup. Printed in ASA or carbon-fiber-reinforced nylon (PA-CF) to handle engine bay heat and gravel hits.",
    },
    caracteristiques: [
      { fr: "Conçue sur mesure pour votre marque, votre modèle et votre année", en: "Custom-designed for your make, model and year" },
      { fr: "Ouverture et conduit inférieurs dirigés vers l'admission", en: "Lower opening and duct aimed at the intake" },
      { fr: "Se fixe sur les points d'ancrage d'origine", en: "Mounts to the factory attachment points" },
      { fr: "Résiste à la chaleur du compartiment moteur", en: "Handles engine bay heat" },
    ],
    materiaux: ["asa", "pa-cf"],
    variantes: [
      {
        id: "vehicule",
        label: { fr: "Véhicule", en: "Vehicle" },
        options: [
          { id: "civic-si-2017", label: { fr: "Honda Civic Si 2017–2021", en: "Honda Civic Si 2017–2021" } },
          { id: "civic-type-r-2017", label: { fr: "Honda Civic Type R 2017–2021", en: "Honda Civic Type R 2017–2021" } },
          { id: "wrx-2015", label: { fr: "Subaru WRX 2015–2021", en: "Subaru WRX 2015–2021" } },
          { id: "gti-mk7", label: { fr: "Volkswagen Golf GTI Mk7 2015–2021", en: "Volkswagen Golf GTI Mk7 2015–2021" } },
          { id: "veloster-n", label: { fr: "Hyundai Veloster N 2019–2022", en: "Hyundai Veloster N 2019–2022" } },
          { id: "elantra-n", label: { fr: "Hyundai Elantra N 2022–2025", en: "Hyundai Elantra N 2022–2025" } },
        ],
      },
      {
        id: "materiau",
        label: { fr: "Matériau", en: "Material" },
        options: [
          { id: "asa", label: { fr: "ASA", en: "ASA" } },
          { id: "pa-cf", label: { fr: "PA-CF (nylon + fibre de carbone)", en: "PA-CF (nylon + carbon fiber)" }, prixDelta: 60 },
        ],
      },
      {
        id: "fini",
        label: { fr: "Fini", en: "Finish" },
        options: [
          { id: "noir-mat", label: { fr: "Noir mat", en: "Matte black" }, pastille: "#151517" },
          { id: "texture", label: { fr: "Noir texturé", en: "Textured black" }, pastille: "radial-gradient(circle,#2a2a30 1px,#151517 1.5px)" },
        ],
      },
    ],
    vehiculesCompatibles: [
      { marque: "Honda", modele: "Civic Si", annees: [2017, 2021] },
      { marque: "Honda", modele: "Civic Type R", annees: [2017, 2021] },
      { marque: "Subaru", modele: "WRX", annees: [2015, 2021] },
      { marque: "Volkswagen", modele: "Golf GTI", annees: [2015, 2021] },
      { marque: "Hyundai", modele: "Veloster N", annees: [2019, 2022] },
      { marque: "Hyundai", modele: "Elantra N", annees: [2022, 2025] },
    ],
    images: [
      "/images/products/grille-conduit-air-01.svg",
      "/images/products/grille-conduit-air-02.svg",
      "/images/products/grille-conduit-air-03.svg",
    ],
    statut: "sur-commande",
    cotes: [
      { label: { fr: "Conduit", en: "Duct" }, valeur: "Ø 76 mm" },
      { label: { fr: "Paroi", en: "Wall" }, valeur: "3,2 mm" },
    ],
    vedette: true,
  },
  {
    id: "MDL-SM-01",
    slug: "piece-sur-mesure",
    nom: { fr: "Pièce sur mesure", en: "Custom part" },
    categorie: "sur-mesure",
    prix: null,
    descriptionCourte: {
      fr: "Un support, un cache, un adaptateur introuvable sur le marché ? Décrivez votre besoin : nous le modélisons et le fabriquons.",
      en: "A bracket, a cover, an adapter that doesn't exist anywhere? Describe your idea, we'll model it and print it.",
    },
    descriptionLongue: {
      fr: "Vous nous transmettez votre idée, votre véhicule, des photos et quelques mesures. Nous vous répondons avec une soumission indiquant le prix et le matériau recommandé. Après acceptation, nous modélisons la pièce en CAO, vous envoyons un aperçu, puis lançons la fabrication.",
      en: "Send us your idea, your vehicle, some photos and a few measurements. We get back to you with a quote: price and recommended material. If you accept, we model the part in CAD, send you a preview, then print it.",
    },
    caracteristiques: [
      { fr: "Soumission gratuite", en: "Free quote" },
      { fr: "Aperçu 3D avant l'impression", en: "3D preview before printing" },
      { fr: "Matériau choisi selon l'usage (chaleur, UV, impacts)", en: "Material chosen for the job (heat, UV, impacts)" },
    ],
    materiaux: ["asa", "petg-cf", "pa-cf"],
    variantes: [],
    vehiculesCompatibles: "universel",
    images: ["/images/products/piece-sur-mesure-01.svg"],
    statut: "disponible",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/** Pièces conçues pour un véhicule précis (marque + modèle + année). */
export function partsForVehicle(v: { annee: number; marque: string; modele: string }): Product[] {
  return products.filter(
    (p) =>
      p.vehiculesCompatibles !== "universel" &&
      p.vehiculesCompatibles.some(
        (c) => c.marque === v.marque && c.modele === v.modele && v.annee >= c.annees[0] && v.annee <= c.annees[1],
      ),
  );
}

/** Pièces qui s'installent sur tous les véhicules (hors sur mesure). */
export function universalParts(): Product[] {
  return products.filter((p) => p.vehiculesCompatibles === "universel" && p.categorie !== "sur-mesure");
}

/** Lien vers la fiche d'une pièce (sans préfixe de langue). */
export function productPath(p: Product): string {
  return p.categorie === "sur-mesure" ? "sur-mesure" : `pieces/${p.slug}`;
}
