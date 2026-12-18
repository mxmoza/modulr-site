/**
 * CATALOGUE — la seule source de vérité pour les produits.
 *
 * Pour ajouter un produit : copie une entrée existante, change l'id, le slug
 * et les textes, puis ajoute tes images dans /public/images/products/.
 * La boutique, la page produit, le sitemap, le panier et le paiement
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
  delaiFabrication: Localized;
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
      fr: "Ta plaque s'enlève et se remet en quelques secondes, sans outil. Parfait pour les photos, les car shows et le lave-auto.",
      en: "Your plate comes off and goes back on in seconds, no tools. Made for photos, car shows and the car wash.",
    },
    descriptionLongue: {
      fr: "Une base se visse dans les trous de plaque existants (ou sur le pare-chocs) et un cadre vient s'y coller grâce à des aimants néodyme encastrés dans la pièce. Pour une photo ou un meet, tu tires sur la plaque et elle part. Tu la remets, elle se recentre toute seule. L'option verrou empêche quiconque de partir avec : sans la goupille ou la vis cachée, le cadre ne sort pas. Imprimé en ASA, un plastique qui encaisse le soleil, la chaleur de l'été et le sel de l'hiver.",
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
          { id: "custom", label: { fr: "Couleur custom (précise-la en commentaire)", en: "Custom color (add it in the notes)" }, pastille: "conic-gradient(#8b5cf6,#e5e7eb,#2e2e33,#8b5cf6)", prixDelta: 10 },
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
    delaiFabrication: { fr: "3 à 5 jours ouvrables", en: "3 to 5 business days" },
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
      fr: "Une grille dessinée pour ton véhicule, avec un conduit dans le bas qui amène plus d'air frais vers ton admission ou ton intercooler.",
      en: "A grille designed for your vehicle, with a lower duct that brings more fresh air to your intake or intercooler.",
    },
    descriptionLongue: {
      fr: "On part des cotes de ton modèle exact pour dessiner une grille (ou un insert) qui s'installe sur les points d'ancrage d'origine. Dans le bas, une ouverture et un conduit canalisent l'air vers ton admission ou ton intercooler au lieu de le laisser se perdre derrière le pare-chocs. Elle est conçue pour amener plus d'air frais vers ton admission. On ne promet pas de gain de puissance chiffré : ça dépend de ton montage. Imprimée en ASA ou en nylon renforcé de fibre de carbone (PA-CF) pour tenir la chaleur du compartiment moteur et les impacts de gravier.",
      en: "We start from your exact model's dimensions to design a grille (or insert) that bolts to the factory mounting points. At the bottom, an opening and a duct channel air toward your intake or intercooler instead of letting it spill behind the bumper. It's designed to bring more fresh air to your intake. We don't promise a horsepower number: that depends on your setup. Printed in ASA or carbon-fiber-reinforced nylon (PA-CF) to handle engine bay heat and gravel hits.",
    },
    caracteristiques: [
      { fr: "Conçue sur mesure pour ta marque, ton modèle et ton année", en: "Custom-designed for your make, model and year" },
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
    delaiFabrication: { fr: "2 à 3 semaines (modélisation + impression)", en: "2 to 3 weeks (modeling + printing)" },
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
      fr: "Un support, un cache, un adaptateur qui n'existe nulle part ? Décris ton idée, on la modélise et on l'imprime.",
      en: "A bracket, a cover, an adapter that doesn't exist anywhere? Describe your idea, we'll model it and print it.",
    },
    descriptionLongue: {
      fr: "Tu nous envoies ton idée, ton véhicule, des photos et quelques mesures. On te revient avec une soumission : prix, matériau conseillé et délai. Si tu acceptes, on modélise la pièce en CAO, on t'envoie un aperçu, puis on imprime.",
      en: "Send us your idea, your vehicle, some photos and a few measurements. We get back to you with a quote: price, recommended material and lead time. If you accept, we model the part in CAD, send you a preview, then print it.",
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
    delaiFabrication: { fr: "Selon la pièce, confirmé dans la soumission", en: "Depends on the part, confirmed in the quote" },
    statut: "disponible",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/** Toutes les marques / modèles présents dans le catalogue, pour les filtres. */
export function vehicleIndex() {
  const map = new Map<string, Map<string, [number, number]>>();
  for (const p of products) {
    if (p.vehiculesCompatibles === "universel") continue;
    for (const v of p.vehiculesCompatibles) {
      const models = map.get(v.marque) ?? new Map();
      const prev = models.get(v.modele);
      models.set(
        v.modele,
        prev ? [Math.min(prev[0], v.annees[0]), Math.max(prev[1], v.annees[1])] : v.annees,
      );
      map.set(v.marque, models);
    }
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([marque, models]) => ({
      marque,
      modeles: [...models.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([modele, annees]) => ({ modele, annees })),
    }));
}
