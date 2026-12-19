# MODULR : site web

Site bilingue (FR/EN) d'une marque d'accessoires et de pièces auto modélisés en CAO et imprimés en 3D au Québec.

Stack : **Next.js 16** (App Router, Cache Components), **TypeScript**, **Tailwind CSS 4**, hébergement visé sur **Vercel**.

> Le nom « MODULR » est provisoire. Tout ce qui identifie la marque se change dans `config/site.ts`.
> Les infos manquantes s'affichent sur le site sous la forme **[À COMPLÉTER]** : cherche ce texte dans le projet pour toutes les retrouver.

---

## 1. Lancer le site

Il faut Node.js 20.9 ou plus récent.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Ouvre http://localhost:3000. Tu es redirigé vers `/fr`, ou vers `/en` si ton navigateur est en anglais.

Autres commandes utiles :

```bash
npm run lint
```

```bash
npm run build
```

Sans clé Resend dans `.env.local`, les formulaires fonctionnent quand même : le contenu des courriels s'affiche dans le terminal où tourne `npm run dev`.

---

## 2. Où est quoi

```
config/site.ts          Nom, courriel, Instagram, TikTok, ville, province, slogan (désactivé)
data/products.ts        LE catalogue : tous les produits, prix, variantes, compatibilités
data/materials.ts       Fiches des matériaux (ASA, PETG-CF, PA-CF)
messages/fr.ts          Tous les textes en français
messages/en.ts          Les mêmes textes en anglais (mêmes clés obligatoires)
app/[lang]/…            Les pages (fr et en partagent les mêmes fichiers)
app/api/…               Envoi des commandes, soumissions, messages, paiement Stripe
app/globals.css         Couleurs, typo, boutons (design tokens en haut du fichier)
components/             Les blocs réutilisables (en-tête, panier, galerie, formulaires…)
public/images/…         Images (temporaires en SVG pour l'instant)
public/models/…         Modèles 3D (.glb)
scripts/                Générateurs des images temporaires et du modèle 3D de démo
```

Pages : accueil (une seule longue page qui défile : hero, sélecteur de véhicule, pourquoi MODULR, pièces en vedette, « du modèle à la pièce », sur mesure, catégories, contact), page produit, sur mesure, à propos, FAQ, contact, panier, livraison et retours, confidentialité, conditions de vente. Chacune existe en `/fr/…` et `/en/…`.

---

## 3. Ajouter ou modifier un produit

Tout se passe dans **`data/products.ts`**. Pour ajouter un produit, copie une entrée existante du tableau `products` et modifie-la :

| Champ | Rôle |
|---|---|
| `id` | Référence interne unique, ex. `MDL-PL-02` |
| `slug` | Adresse de la page : `/fr/pieces/<slug>` |
| `nom`, `descriptionCourte`, `descriptionLongue` | Textes `{ fr, en }` |
| `categorie` | `"plaques"`, `"grilles"` ou `"sur-mesure"` |
| `prix` | Prix de base en CAD avant taxes. `null` = sur soumission (pas d'ajout au panier) |
| `prixAPartirDe` | `true` pour afficher « À partir de » |
| `caracteristiques` | Liste de puces `{ fr, en }` |
| `materiaux` | `["asa", "petg-cf", "pa-cf"]` (fiches dans `data/materials.ts`) |
| `variantes` | Groupes d'options. Chaque option peut avoir un `prixDelta` (montant ajouté) et une `pastille` (couleur CSS pour les sélecteurs de couleur) |
| `vehiculesCompatibles` | `"universel"`, ou une liste `{ marque, modele, annees: [début, fin] }`. Elle alimente le sélecteur Année → Marque → Modèle de l'accueil. Les noms doivent être écrits exactement comme dans `data/vehicles.ts` |
| `images` | Chemins dans `/public`. La première sert de vignette |
| `modele3d` | Optionnel, ex. `/models/mon-produit.glb` |
| `statut` | `"disponible"`, `"sur-commande"` ou `"bientôt"` (un produit « bientôt » ne s'ajoute pas au panier) |
| `cotes` | Optionnel : petit tableau de cotes sur la fiche |
| `vedette` | `true` pour l'afficher sur la page d'accueil |

Tout se met à jour automatiquement : le sélecteur de véhicule, la page produit, le panier, le sitemap, les données structurées Google et le prix recalculé côté serveur.

**Les prix sont toujours recalculés sur le serveur** à partir de ce fichier. Un client ne peut pas modifier le prix dans son navigateur.

---

## 4. Remplacer les images

Les images actuelles sont des dessins techniques temporaires en SVG, marqués « IMAGE TEMPORAIRE » avec leur nom de fichier.

**Le plus simple :** remplace le fichier en gardant le même nom.

**Avec des photos (.jpg / .webp), c'est recommandé :**
1. Mets ta photo dans `public/images/products/`, ex. `support-plaque-aimante-01.webp`.
2. Change le chemin dans `data/products.ts` (champ `images`).
3. Format conseillé : 1600 × 1200 px (ratio 4:3), moins de 400 Ko. Next.js optimise les photos automatiquement.

Les images de la galerie d'accueil sont dans `public/images/galerie/`, et leur liste (avec les légendes FR/EN) est en haut de `app/[lang]/page.tsx`. L'image de l'atelier est `public/images/atelier/imprimantes.svg`.

Pour regénérer les images temporaires :

```bash
node scripts/generate-placeholders.mjs
```

Attention : cette commande écrase les fichiers du même nom.

**Logo :** il est dessiné en SVG dans `components/Logo.tsx`. Pour mettre ton vrai logo, place ton fichier dans `public/brand/logo.svg` et suis le commentaire en haut de `Logo.tsx`. L'icône d'onglet est `app/icon.svg`.

---

## 5. Ajouter un modèle 3D

La page produit affiche un onglet **« Modèle 3D »** seulement si le fichier indiqué dans `modele3d` existe dans `public/models/`.

1. Exporte ta pièce en **.glb** (glTF binaire). Depuis Fusion 360 / Onshape / SolidWorks, exporte en STEP ou OBJ puis convertis avec Blender (Fichier → Exporter → glTF 2.0, format « glb »).
2. Garde le fichier léger (moins de 5 Mo). Dans Blender, l'option *Compression Draco* aide beaucoup.
3. Dépose-le dans `public/models/`, ex. `public/models/grille-conduit-air.glb`.
4. Dans `data/products.ts`, ajoute `modele3d: "/models/grille-conduit-air.glb"` au produit.

Un modèle de démonstration simplifié (vue éclatée) du support de plaque est fourni : `public/models/support-plaque-aimante.glb`. Remplace-le par ton vrai export. La visionneuse utilise [`<model-viewer>`](https://modelviewer.dev) de Google, chargée seulement quand on ouvre l'onglet 3D.

---

## 6. Brancher les formulaires (phase 1 : commandes par courriel)

Les trois formulaires (commande du panier, pièce sur mesure avec photos, contact) passent par [Resend](https://resend.com).

1. Crée un compte Resend et une clé API.
2. (Recommandé) Ajoute et vérifie ton domaine dans Resend, pour envoyer depuis `commandes@ton-domaine.ca`.
3. Dans `.env.local` (et sur Vercel) :
   ```
   RESEND_API_KEY=re_xxxxxxxx
   ORDER_EMAIL_TO=toi@ton-domaine.ca
   EMAIL_FROM=MODULR <commandes@ton-domaine.ca>
   ```
4. Redémarre `npm run dev`.

Tu reçois un courriel par commande, avec le détail des options, le sous-total recalculé et les coordonnées du client. Le bouton « Répondre » écrit directement au client. Les photos du formulaire sur mesure arrivent en pièces jointes : elles sont réduites à 1600 px dans le navigateur, avec 6 photos et 4 Mo au maximum, ce qui respecte la limite de 4,5 Mo de Vercel.

Le panier est gardé dans le navigateur (`localStorage`). Un champ piège invisible filtre les robots.

### Demandes sur mesure : photos + mesures

La page `/fr/sur-mesure` guide le client en trois étapes avant le formulaire (`components/custom/CustomGuide.tsx`) :

1. **Les photos** : liste des vues à prendre (ensemble, face/profil, fixations, pièce d'origine, ruban à mesurer visible).
2. **Les mesures** : schéma L / H / P / E / Ø et champs en millimètres dans le formulaire (largeur, hauteur, profondeur, entraxe des fixations, diamètre des trous), plus un champ libre.
3. **L'envoi** : le formulaire (photos en pièces jointes), ou un bouton « Écrire par courriel » qui ouvre la messagerie du client avec un objet et un modèle de message déjà remplis.

Tu reçois un courriel avec chaque mesure sur sa propre ligne, prêt à reporter dans ton logiciel 3D.

**Ton adresse courriel** : remplace `email: TODO` dans `config/site.ts` par ton adresse (ex. `email: "info@ton-domaine.ca"`). Elle sert à la fois au bouton « Écrire par courriel », au pied de page et, si `ORDER_EMAIL_TO` n'est pas défini, de destinataire des formulaires. Tant qu'elle n'est pas remplie, le bouton affiche « [À COMPLÉTER] ».

---

## 7. Activer le paiement Stripe (phase 2, déjà préparé)

Le code est en place mais inactif : `app/api/checkout/route.ts` et `lib/stripe.ts`.

1. Crée un compte [Stripe](https://dashboard.stripe.com) et récupère ta **clé secrète** (commence par `sk_test_` en mode test).
2. (Recommandé) Active **Stripe Tax** dans le tableau de bord pour calculer la TPS et la TVQ automatiquement.
3. Dans `.env.local` puis sur Vercel :
   ```
   NEXT_PUBLIC_CHECKOUT_MODE=stripe
   STRIPE_SECRET_KEY=sk_test_xxxxxxxx
   STRIPE_AUTOMATIC_TAX=true
   ```
4. Redémarre ou redéploie. Dans le panier, le formulaire de coordonnées est remplacé par un bouton **« Payer par carte »** qui ouvre Stripe Checkout (adresse de livraison au Canada, téléphone, prix en CAD recalculés côté serveur).
5. Après paiement, le client revient sur `/fr/panier?paiement=reussi` et son panier est vidé.
6. Teste avec la carte `4242 4242 4242 4242`, puis remplace par ta clé `sk_live_` pour la mise en ligne.

Pour aller plus loin : ajoute des tarifs de livraison (`shipping_options`) dans `app/api/checkout/route.ts`, et un webhook `checkout.session.completed` pour recevoir un courriel à chaque paiement.

Pour revenir à la phase 1, remets `NEXT_PUBLIC_CHECKOUT_MODE=email`.

---

## 8. Déployer sur Vercel

1. Pousse le projet sur GitHub.
2. Sur [vercel.com](https://vercel.com) : **Add New → Project**, puis importe le dépôt. Vercel détecte Next.js tout seul.
3. Dans **Settings → Environment Variables**, ajoute les variables de `.env.example`, surtout `NEXT_PUBLIC_SITE_URL` (ton adresse finale), `RESEND_API_KEY`, `ORDER_EMAIL_TO` et `EMAIL_FROM`.
4. **Deploy**. Ensuite, chaque `git push` sur la branche principale redéploie le site.
5. Ajoute ton nom de domaine dans **Settings → Domains**, puis mets à jour `NEXT_PUBLIC_SITE_URL` et redéploie.
6. Soumets `https://ton-domaine.ca/sitemap.xml` dans Google Search Console.

---

## 9. Ce qui reste à compléter

Cherche `À COMPLÉTER` et `TO COMPLETE` dans le projet. Il reste :
- `config/site.ts` : courriel, Instagram, TikTok, ville ; nom définitif de la compagnie.
- `messages/fr.ts` et `messages/en.ts` : l'histoire (À propos), tes imprimantes, les tarifs de livraison, le lieu de ramassage, le responsable de la protection des renseignements personnels (Loi 25), et la raison sociale, le NEQ et les numéros de TPS/TVQ (conditions de vente).
- `data/products.ts` : les prix (valeurs de départ à confirmer) et la liste de véhicules compatibles de la grille (exemples à valider).
- Les vraies photos et les vrais modèles 3D.

Les textes légaux sont une base de départ rédigée pour le Québec (Loi sur la protection du consommateur, Loi 25). Fais-les relire avant la mise en ligne.

---

## 10. Design

- **Direction** : atelier clair et éditorial. Fond papier `#f3f2ef`, encre `#0f1012`, filets fins `#d6d5d0`, sections « nuit » en noir carbone, un seul accent : le violet de la marque `#8b5cf6` (`#7c3aed` pour le texte et les boutons violets). Tout est en haut de `app/globals.css`.
- **Typo** : Archivo élargi pour les titres, Montserrat pour le mot-symbole MODULR, Instrument Sans pour le texte, JetBrains Mono pour les petites étiquettes techniques.
- **Logo** : `components/Logo.tsx`, reproduit du guide de marque : un M de côté formé d'un chevron violet, d'une diagonale acier et d'un bloc violet, suivi du mot-symbole MODULR en Montserrat. Version claire et foncée.
- **Ton** : vouvoiement, vocabulaire professionnel (« voiture », « véhicule », « automobile »).
- **Mouvement, « couche par couche »** : tout ce qui apparaît se construit comme une pièce imprimée, par couches successives, avec une buse violette sur le front d'impression. Le moteur est dans `components/motion/Motion.tsx` (rendu par `app/[lang]/template.tsx`) et les styles à la fin de `app/globals.css`.
  - **Ouverture** : à la première visite, le logo s'imprime avec un compteur de 0 à 100 %, puis le rideau se lève et le titre s'imprime ligne par ligne (une fois par session).
  - **Défilement lissé** avec [Lenis](https://lenis.darkroom.engineering) (souris et pavé tactile ; le tactile reste natif).
  - **Attributs à poser sur n'importe quel élément** : `data-reveal` (monte en fondu), `data-reveal="print"` (s'imprime couche par couche), `"lines"` (titres via `<Lines>`), `"letters"`, `"left"`, `"clip"` ; `data-progress` donne `--p` et `--e` (0 → 1) pour les effets liés au défilement ; `data-marquee` pour un bandeau qui suit la vitesse et le sens du défilement ; `data-magnetic` pour un bouton attiré par la souris.
  - **Autres effets** : panneau du héros qui s'élargit au défilement, texte qui s'allume mot à mot, en-tête qui se range quand on descend, tracés CAO qui se dessinent, rangées dont le fond s'imprime au survol, transitions entre les pages.
  - Tout est désactivé si « réduire les animations » est actif dans le système.
- **Véhicules** : `data/vehicles.ts` contient la liste du sélecteur (marques, modèles, plages d'années). Ajoute une ligne pour ajouter un véhicule. Le véhicule choisi est gardé sur l'appareil et pré-remplit le formulaire sur mesure.
- Pensé mobile d'abord. Lighthouse mobile en local (accueil) : 93 en performance, 100 en accessibilité, bonnes pratiques et SEO.
