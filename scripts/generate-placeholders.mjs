/**
 * Génère les images temporaires (SVG) du site, au style « dessin technique ».
 * Lance : node scripts/generate-placeholders.mjs
 *
 * Quand tu as tes vraies photos, remplace simplement le fichier du même nom
 * (ou mets un .jpg/.webp et change le chemin dans data/products.ts).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const W = 1200;
const H = 900;
const C = {
  bg: "#111114",
  grid: "#1f1f24",
  gridMajor: "#2a2a30",
  line: "#6b6b74",
  light: "#e5e7eb",
  ash: "#a0a0aa",
  violet: "#8b5cf6",
  plate: "#19191d",
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function frame(file, title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Montserrat, Arial, sans-serif">
<defs>
  <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${C.grid}" stroke-width="1"/></pattern>
  <pattern id="G" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="url(#g)"/><path d="M100 0H0V100" fill="none" stroke="${C.gridMajor}" stroke-width="1"/></pattern>
  <radialGradient id="glow" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#7c3aed" stop-opacity=".22"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient>
  <marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 2L10 5L0 8z" fill="${C.ash}"/></marker>
  <pattern id="hex" width="28" height="48" patternUnits="userSpaceOnUse" patternTransform="scale(1)"><path d="M14 0L28 8V24L14 32L0 24V8Z M14 32V48" fill="none" stroke="${C.line}" stroke-width="2"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<rect width="${W}" height="${H}" fill="url(#G)"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
<g>${body}</g>
<g font-size="17">
  <rect x="${W - 452}" y="${H - 92}" width="420" height="60" fill="${C.bg}" stroke="${C.gridMajor}"/>
  <path d="M${W - 452} ${H - 62}H${W - 32}" stroke="${C.gridMajor}"/>
  <text x="${W - 438}" y="${H - 71}" fill="${C.light}" font-weight="700">${esc(title)}</text>
  <text x="${W - 438}" y="${H - 41}" fill="${C.ash}" font-size="14">IMAGE TEMPORAIRE · ${esc(file)}</text>
</g>
<path d="M28 28h28M28 28v28M${W - 28} 28h-28M${W - 28} 28v28M28 ${H - 28}h28M28 ${H - 28}v-28" stroke="${C.violet}" stroke-width="2" fill="none"/>
</svg>
`;
}

const dimH = (x1, x2, y, label) => `
<g stroke="${C.ash}" fill="${C.ash}" font-size="20" font-weight="600">
<path d="M${x1} ${y - 16}V${y + 16}M${x2} ${y - 16}V${y + 16}"/>
<line x1="${x1 + 4}" y1="${y}" x2="${x2 - 4}" y2="${y}" marker-start="url(#a)" marker-end="url(#a)"/>
<rect x="${(x1 + x2) / 2 - 58}" y="${y - 15}" width="116" height="30" fill="${C.bg}" stroke="none"/>
<text x="${(x1 + x2) / 2}" y="${y + 7}" text-anchor="middle" stroke="none">${label}</text></g>`;

const dimV = (y1, y2, x, label) => `
<g stroke="${C.ash}" fill="${C.ash}" font-size="20" font-weight="600">
<path d="M${x - 16} ${y1}H${x + 16}M${x - 16} ${y2}H${x + 16}"/>
<line x1="${x}" y1="${y1 + 4}" x2="${x}" y2="${y2 - 4}" marker-start="url(#a)" marker-end="url(#a)"/>
<rect x="${x - 15}" y="${(y1 + y2) / 2 - 58}" width="30" height="116" fill="${C.bg}" stroke="none"/>
<text x="${x}" y="${(y1 + y2) / 2}" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${x} ${(y1 + y2) / 2})" stroke="none">${label}</text></g>`;

const callout = (x1, y1, x2, y2, text, anchor = "start") => `
<g font-size="20" font-weight="600"><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C.violet}" stroke-width="1.5"/><circle cx="${x1}" cy="${y1}" r="4" fill="${C.violet}"/>
<text x="${x2 + (anchor === "start" ? 10 : -10)}" y="${y2 + 7}" text-anchor="${anchor}" fill="${C.light}">${esc(text)}</text></g>`;

const magnet = (x, y, r = 18) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.violet}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="${C.violet}"/>`;

// ---------- Support de plaque ----------
function plateFront() {
  const x = 230, y = 200, w = 740, h = 370;
  const mags = [[x + 60, y + 60], [x + w / 2, y + 60], [x + w - 60, y + 60], [x + 60, y + h - 60], [x + w / 2, y + h - 60], [x + w - 60, y + h - 60]];
  return `
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${C.plate}" stroke="${C.light}" stroke-width="3"/>
<rect x="${x + 36}" y="${y + 36}" width="${w - 72}" height="${h - 72}" rx="8" fill="#141417" stroke="${C.line}" stroke-width="2"/>
<text x="${x + w / 2}" y="${y + h / 2 + 34}" text-anchor="middle" font-size="96" font-weight="800" letter-spacing="10" fill="${C.light}">MOD 3D</text>
<rect x="${x + w / 2 - 130}" y="${y + 70}" width="260" height="8" fill="${C.line}"/>
${mags.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="18" fill="none" stroke="${C.violet}" stroke-width="2" stroke-dasharray="4 5"/>`).join("")}
${dimH(x, x + w, y + h + 70, "305 mm")}
${dimV(y, y + h, x - 70, "152 mm")}
${callout(x + w - 60, y + 60, x + w + 40, y - 70, "Aimant N52 encastré", "end")}`;
}

function plateExploded() {
  const iso = (x, y, w, h, off, stroke, fill = "none", extra = "") =>
    `<g transform="translate(${off[0]} ${off[1]}) skewY(-12)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="3" ${extra}/></g>`;
  const mags = (ox, oy) => [[90, 70], [340, 70], [590, 70], [90, 250], [340, 250], [590, 250]]
    .map(([a, b]) => `<g transform="translate(${ox} ${oy}) skewY(-12)">${magnet(a, b, 16)}</g>`).join("");
  return `
${iso(0, 0, 680, 320, [200, 470], C.line, "#16161a")}
<g transform="translate(200 470) skewY(-12)"><rect x="200" y="140" width="60" height="22" rx="11" fill="none" stroke="${C.line}" stroke-width="2"/><rect x="420" y="140" width="60" height="22" rx="11" fill="none" stroke="${C.line}" stroke-width="2"/></g>
${mags(200, 470)}
${[[90, 70], [590, 70], [90, 250], [590, 250]].map(([a, b]) => {
    const sk = (px, py, ox, oy) => [ox + px, oy + py - Math.tan((12 * Math.PI) / 180) * px];
    const [x1, y1] = sk(a, b, 200, 470);
    const [x2, y2] = sk(a, b, 320, 230);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.violet}" stroke-width="1.5" stroke-dasharray="6 7"/>`;
  }).join("")}
${iso(0, 0, 680, 320, [320, 230], C.light, "#1b1b20")}
<g transform="translate(320 230) skewY(-12)"><rect x="34" y="34" width="612" height="252" rx="8" fill="#141417" stroke="${C.line}" stroke-width="2"/><text x="340" y="190" text-anchor="middle" font-size="80" font-weight="800" letter-spacing="8" fill="${C.light}">MOD 3D</text></g>
${callout(330, 650, 120, 760, "Base fixée au véhicule")}
${callout(780, 260, 900, 140, "Cadre + plaque amovibles")}
${callout(460, 560, 560, 830, "6 × aimants N52")}`;
}

function plateCar() {
  // arrière de voiture stylisé
  return `
<path d="M150 640 C150 470 230 360 360 330 L840 330 C970 360 1050 470 1050 640 L1050 700 L150 700 Z" fill="#141417" stroke="${C.line}" stroke-width="3"/>
<path d="M300 330 L380 190 L820 190 L900 330" fill="none" stroke="${C.line}" stroke-width="3"/>
<path d="M395 205 L805 205 L870 320 L330 320 Z" fill="#0d0d10" stroke="${C.gridMajor}" stroke-width="2"/>
<path d="M190 430 H420 L400 470 H200 Z M1010 430 H780 L800 470 H1000 Z" fill="${C.violet}" opacity=".85"/>
<path d="M190 430 H420 M1010 430 H780" stroke="#c4b5fd" stroke-width="3"/>
<rect x="470" y="500" width="260" height="130" rx="8" fill="#1b1b20" stroke="${C.light}" stroke-width="3"/>
<text x="600" y="582" text-anchor="middle" font-size="44" font-weight="800" letter-spacing="5" fill="${C.light}">MOD 3D</text>
<rect x="230" y="700" width="120" height="70" rx="8" fill="#0d0d10" stroke="${C.line}" stroke-width="2"/>
<rect x="850" y="700" width="120" height="70" rx="8" fill="#0d0d10" stroke="${C.line}" stroke-width="2"/>
<path d="M480 500 l-70 -70 M720 500 l70 -70" stroke="${C.violet}" stroke-width="1.5" stroke-dasharray="6 7"/>
${callout(730, 520, 900, 120, "Retrait sans outil")}`;
}

// ---------- Grille ----------
function grilleFront() {
  return `
<path d="M120 380 C160 280 320 240 600 240 C880 240 1040 280 1080 380 L1100 600 C1060 660 900 690 600 690 C300 690 140 660 100 600 Z" fill="#141417" stroke="${C.line}" stroke-width="3"/>
<path d="M170 300 L360 360 L230 380 Z M1030 300 L840 360 L970 380 Z" fill="#0d0d10" stroke="${C.line}" stroke-width="2"/>
<path d="M330 380 H870 L830 480 H370 Z" fill="url(#hex)" stroke="${C.light}" stroke-width="3"/>
<path d="M410 540 H790 L760 620 H440 Z" fill="#0b0b0d" stroke="${C.violet}" stroke-width="3"/>
<path d="M450 560 H750 M460 580 H740 M470 600 H730" stroke="${C.violet}" stroke-width="2" opacity=".6"/>
${[480, 560, 640, 720].map((x) => `<path d="M${x} 780 V650" stroke="${C.violet}" stroke-width="2.5" marker-end="url(#a)" opacity=".9"/>`).join("")}
${callout(600, 580, 1060, 790, "Conduit vers l'admission", "end")}
${callout(830, 420, 980, 190, "Grille sur mesure")}`;
}

function grilleSection() {
  return `
<path d="M130 300 C200 260 250 250 300 250 L300 640 C230 640 170 620 130 590 Z" fill="#141417" stroke="${C.line}" stroke-width="3"/>
<text x="150" y="230" fill="${C.ash}" font-size="20" font-weight="600">PARE-CHOCS</text>
<path d="M300 470 C420 470 470 470 520 430 L700 300 L780 300" fill="none" stroke="${C.light}" stroke-width="4"/>
<path d="M300 560 C430 560 520 560 580 500 L740 380 L780 380" fill="none" stroke="${C.light}" stroke-width="4"/>
<rect x="780" y="250" width="280" height="190" rx="10" fill="#16161a" stroke="${C.violet}" stroke-width="3"/>
${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${800 + i * 38} 262 V428" stroke="${C.line}" stroke-width="2"/>`).join("")}
<text x="920" y="480" text-anchor="middle" fill="${C.light}" font-size="22" font-weight="700">INTERCOOLER / ADMISSION</text>
${[0, 1, 2].map((i) => `<path d="M${180 + i * 10} ${490 + i * 26} C 400 ${495 + i * 26}, 500 ${490 + i * 20}, ${640 + i * 20} ${370 + i * 10} L 760 ${320 + i * 25}" fill="none" stroke="${C.violet}" stroke-width="3" stroke-dasharray="14 10" marker-end="url(#a)"/>`).join("")}
${dimV(470, 560, 260, "Ø 76")}
${callout(520, 430, 560, 170, "Conduit imprimé, paroi 3,2 mm")}`;
}

function grilleDetail() {
  return `
<rect x="200" y="170" width="800" height="520" rx="12" fill="url(#hex)" stroke="${C.light}" stroke-width="3"/>
<rect x="200" y="170" width="800" height="520" rx="12" fill="none" stroke="${C.gridMajor}" stroke-width="40" opacity=".55"/>
<circle cx="600" cy="430" r="150" fill="none" stroke="${C.violet}" stroke-width="2.5" stroke-dasharray="8 8"/>
${dimH(200, 1000, 760, "Gabarit véhicule")}
${callout(700, 320, 980, 120, "Nid d'abeille 3 mm", "end")}`;
}

// ---------- Sur mesure ----------
function customPart() {
  return `
<path d="M260 560 L470 330 C500 296 540 280 585 280 L840 280 C900 280 940 320 940 380 L940 420 C940 470 900 510 850 510 L640 510 L470 690 C430 730 370 730 330 690 L270 630 C250 610 245 580 260 560 Z" fill="#16161a" stroke="${C.light}" stroke-width="3"/>
${magnet(360, 620, 34).replace(new RegExp(C.violet, "g"), C.line)}
<circle cx="840" cy="395" r="48" fill="${C.bg}" stroke="${C.light}" stroke-width="3"/><circle cx="840" cy="395" r="26" fill="none" stroke="${C.violet}" stroke-width="2.5"/>
<circle cx="640" cy="395" r="30" fill="${C.bg}" stroke="${C.light}" stroke-width="3"/>
<path d="M500 420 L600 330" stroke="${C.line}" stroke-width="2" stroke-dasharray="6 6"/>
${dimH(260, 940, 790, "Tes mesures")}
${dimV(280, 510, 1030, "Tes mesures")}
${callout(840, 395, 980, 190, "Points d'ancrage d'origine", "end")}
<g stroke="${C.ash}" stroke-width="2" fill="none"><path d="M150 180 h170 v36 h-170 z"/><path d="M170 216 v40 M200 216 v24 M230 216 v40 M260 216 v24 M290 216 v40"/></g>
<text x="150" y="160" fill="${C.ash}" font-size="18" font-weight="600">PIED À COULISSE</text>`;
}

// ---------- Galerie ----------
function printerBed(label) {
  return `
<rect x="250" y="120" width="700" height="80" rx="6" fill="#16161a" stroke="${C.line}" stroke-width="3"/>
<rect x="560" y="200" width="80" height="120" fill="#1b1b20" stroke="${C.light}" stroke-width="3"/>
<path d="M585 320 L600 360 L615 320 Z" fill="${C.violet}"/>
<rect x="180" y="640" width="840" height="40" rx="4" fill="#16161a" stroke="${C.line}" stroke-width="3"/>
${Array.from({ length: 14 }, (_, i) => `<rect x="${330 + i * 0}" y="${620 - i * 18}" width="540" height="16" rx="3" fill="none" stroke="${i === 13 ? C.violet : C.light}" stroke-width="${i === 13 ? 3 : 1.5}" opacity="${0.4 + i * 0.04}"/>`).join("")}
${callout(870, 380, 1000, 300, label, "end")}`;
}

function magnets() {
  return `${[0, 1, 2, 3, 4, 5].map((i) => {
    const x = 280 + (i % 3) * 320;
    const y = 310 + Math.floor(i / 3) * 260;
    return `<ellipse cx="${x}" cy="${y + 30}" rx="90" ry="30" fill="#16161a" stroke="${C.line}" stroke-width="3"/><rect x="${x - 90}" y="${y - 10}" width="180" height="40" fill="#16161a"/><path d="M${x - 90} ${y - 10}V${y + 30}M${x + 90} ${y - 10}V${y + 30}" stroke="${C.line}" stroke-width="3"/><ellipse cx="${x}" cy="${y - 10}" rx="90" ry="30" fill="#1d1d22" stroke="${C.light}" stroke-width="3"/><text x="${x}" y="${y - 2}" text-anchor="middle" font-size="22" font-weight="800" fill="${C.violet}">N52</text>`;
  }).join("")}
${dimH(190, 370, 760, "Ø 12 mm")}`;
}

function layers() {
  return `${Array.from({ length: 22 }, (_, i) => `<path d="M140 ${200 + i * 22} C 400 ${190 + i * 22}, 800 ${210 + i * 22}, 1060 ${200 + i * 22}" fill="none" stroke="${i % 5 === 0 ? C.violet : C.line}" stroke-width="${i % 5 === 0 ? 3 : 2}"/>`).join("")}
${dimV(200, 244, 1110, "0,2")}
${callout(600, 420, 760, 130, "Couches de 0,2 mm, PA-CF")}`;
}

function measuring() {
  return `
<path d="M100 420 C220 330 420 300 600 300 C780 300 980 330 1100 420 L1100 640 L100 640 Z" fill="#141417" stroke="${C.line}" stroke-width="3"/>
<rect x="420" y="440" width="360" height="120" rx="8" fill="none" stroke="${C.light}" stroke-width="3" stroke-dasharray="10 8"/>
<rect x="300" y="380" width="600" height="34" fill="#e5e7eb" opacity=".92"/>
${Array.from({ length: 31 }, (_, i) => `<path d="M${300 + i * 20} 380 v${i % 5 === 0 ? 20 : 10}" stroke="#111114" stroke-width="2"/>`).join("")}
${dimH(420, 780, 620, "Relevé")}
${callout(780, 440, 960, 200, "Cotes prises sur le véhicule", "end")}`;
}

const files = [
  ["images/products/support-plaque-aimante-01.svg", "Support de plaque · vue de face", plateFront()],
  ["images/products/support-plaque-aimante-02.svg", "Support de plaque · vue éclatée", plateExploded()],
  ["images/products/support-plaque-aimante-03.svg", "Support de plaque · installé", plateCar()],
  ["images/products/grille-conduit-air-01.svg", "Grille à conduit · vue de face", grilleFront()],
  ["images/products/grille-conduit-air-02.svg", "Grille à conduit · coupe du conduit", grilleSection()],
  ["images/products/grille-conduit-air-03.svg", "Grille à conduit · détail", grilleDetail()],
  ["images/products/piece-sur-mesure-01.svg", "Pièce sur mesure · exemple", customPart()],
  ["images/galerie/galerie-01.svg", "Impression d'un cadre en ASA", printerBed("Cadre en cours")],
  ["images/galerie/galerie-02.svg", "Aimants néodyme", magnets()],
  ["images/galerie/galerie-03.svg", "Coupe du conduit d'air", grilleSection()],
  ["images/galerie/galerie-04.svg", "Plaque retirée pour la photo", plateCar()],
  ["images/galerie/galerie-05.svg", "Couches d'impression PA-CF", layers()],
  ["images/galerie/galerie-06.svg", "Prise de mesures", measuring()],
  ["images/atelier/imprimantes.svg", "L'atelier · imprimantes", printerBed("Enceinte chauffée")],
];

for (const [path, title, body] of files) {
  const out = join(root, path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, frame(path.split("/").pop(), title, body));
  console.log("✓", path);
}
