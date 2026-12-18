/**
 * Génère un modèle 3D simplifié (vue éclatée) du support de plaque aimanté :
 * public/models/support-plaque-aimante.glb
 * Lance : node scripts/generate-glb.mjs
 *
 * C'est un modèle de démonstration fait de formes simples. Remplace-le par
 * l'export .glb de ton vrai fichier CAO (même nom de fichier) quand tu l'as.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "models", "support-plaque-aimante.glb");

// ---- Géométrie (mètres). X = largeur, Y = hauteur, Z = profondeur ----
function box(w, h, d) {
  const x = w / 2, y = h / 2, z = d / 2;
  const faces = [
    [[1, 0, 0], [[x, -y, -z], [x, y, -z], [x, y, z], [x, -y, z]]],
    [[-1, 0, 0], [[-x, -y, z], [-x, y, z], [-x, y, -z], [-x, -y, -z]]],
    [[0, 1, 0], [[-x, y, -z], [-x, y, z], [x, y, z], [x, y, -z]]],
    [[0, -1, 0], [[-x, -y, z], [-x, -y, -z], [x, -y, -z], [x, -y, z]]],
    [[0, 0, 1], [[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]]],
    [[0, 0, -1], [[x, -y, -z], [-x, -y, -z], [-x, y, -z], [x, y, -z]]],
  ];
  const pos = [], nor = [], idx = [];
  faces.forEach(([n, verts], f) => {
    verts.forEach((v) => (pos.push(...v), nor.push(...n)));
    const o = f * 4;
    idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  });
  return { pos, nor, idx };
}

/** Cylindre dont l'axe suit Z (face vers l'avant). */
function cylinder(r, d, seg = 32) {
  const pos = [], nor = [], idx = [];
  const z0 = -d / 2, z1 = d / 2;
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    pos.push(r * c, r * s, z0, r * c, r * s, z1);
    nor.push(c, s, 0, c, s, 0);
  }
  for (let i = 0; i < seg; i++) {
    const a = i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  for (const [z, nz] of [[z1, 1], [z0, -1]]) {
    const center = pos.length / 3;
    pos.push(0, 0, z);
    nor.push(0, 0, nz);
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      pos.push(r * Math.cos(a), r * Math.sin(a), z);
      nor.push(0, 0, nz);
    }
    for (let i = 0; i < seg; i++) {
      const a = center + 1 + i;
      if (nz > 0) idx.push(center, a, a + 1);
      else idx.push(center, a + 1, a);
    }
  }
  return { pos, nor, idx };
}

// ---- Matériaux ----
const MATS = {
  base: { baseColorFactor: [0.06, 0.06, 0.07, 1], metallicFactor: 0.1, roughnessFactor: 0.75 },
  frame: { baseColorFactor: [0.11, 0.11, 0.12, 1], metallicFactor: 0.2, roughnessFactor: 0.55 },
  plate: { baseColorFactor: [0.86, 0.87, 0.89, 1], metallicFactor: 0.6, roughnessFactor: 0.35 },
  magnet: { baseColorFactor: [0.55, 0.36, 0.96, 1], metallicFactor: 0.9, roughnessFactor: 0.25 },
};
const matNames = Object.keys(MATS);

// ---- Scène ----
const W = 0.305, H = 0.152;
const parts = [];
const add = (geo, mat, t) => parts.push({ geo, mat, t });

// Base fixée au véhicule
add(box(W + 0.016, H + 0.016, 0.006), "base", [0, 0, 0]);
// Cadre (exploded : décalé vers l'avant)
const LIFT = 0.045, bw = 0.014, fz = LIFT + 0.006;
add(box(W + 0.016, bw, 0.008), "frame", [0, H / 2 + 0.008 - bw / 2, fz]);
add(box(W + 0.016, bw, 0.008), "frame", [0, -(H / 2 + 0.008 - bw / 2), fz]);
add(box(bw, H + 0.016 - 2 * bw, 0.008), "frame", [W / 2 + 0.008 - bw / 2, 0, fz]);
add(box(bw, H + 0.016 - 2 * bw, 0.008), "frame", [-(W / 2 + 0.008 - bw / 2), 0, fz]);
add(box(W - 0.012, H - 0.012, 0.004), "frame", [0, 0, fz - 0.003]);
// Plaque
add(box(W - 0.02, H - 0.02, 0.0012), "plate", [0, 0, fz + 0.0008]);
// Aimants (base et cadre)
for (const x of [-W / 2 + 0.03, 0, W / 2 - 0.03]) {
  for (const y of [H / 2 - 0.028, -H / 2 + 0.028]) {
    add(cylinder(0.006, 0.004), "magnet", [x, y, 0.004]);
    add(cylinder(0.006, 0.004), "magnet", [x, y, LIFT - 0.002]);
  }
}

// ---- Encodage glTF binaire ----
const bufs = [], bufferViews = [], accessors = [], meshes = [], nodes = [];
let offset = 0;
const pushBuf = (typed, target) => {
  const b = Buffer.from(typed.buffer);
  const pad = (4 - (b.length % 4)) % 4;
  bufs.push(b, Buffer.alloc(pad));
  bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: b.length, target });
  offset += b.length + pad;
  return bufferViews.length - 1;
};

for (const { geo, mat, t } of parts) {
  const pos = new Float32Array(geo.pos);
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i += 3)
    for (let k = 0; k < 3; k++) {
      min[k] = Math.min(min[k], pos[i + k]);
      max[k] = Math.max(max[k], pos[i + k]);
    }
  const pv = pushBuf(pos, 34962);
  const nv = pushBuf(new Float32Array(geo.nor), 34962);
  const iv = pushBuf(new Uint16Array(geo.idx), 34963);
  accessors.push({ bufferView: pv, componentType: 5126, count: pos.length / 3, type: "VEC3", min, max });
  accessors.push({ bufferView: nv, componentType: 5126, count: pos.length / 3, type: "VEC3" });
  accessors.push({ bufferView: iv, componentType: 5123, count: geo.idx.length, type: "SCALAR" });
  const a = accessors.length;
  meshes.push({ primitives: [{ attributes: { POSITION: a - 3, NORMAL: a - 2 }, indices: a - 1, material: matNames.indexOf(mat) }] });
  nodes.push({ mesh: meshes.length - 1, translation: t });
}

const bin = Buffer.concat(bufs);
const gltf = {
  asset: { version: "2.0", generator: "MODULR generate-glb" },
  scene: 0,
  scenes: [{ nodes: [nodes.length] }],
  // Nœud racine : plaque debout, légèrement inclinée pour l'aperçu
  nodes: [...nodes, { name: "SupportPlaque", children: nodes.map((_, i) => i), rotation: [0, 0, 0, 1] }],
  meshes,
  materials: matNames.map((name) => ({ name, pbrMetallicRoughness: MATS[name] })),
  accessors,
  bufferViews,
  buffers: [{ byteLength: bin.length }],
};

let json = Buffer.from(JSON.stringify(gltf));
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
const chunk = (buf, type) => {
  const h = Buffer.alloc(8);
  h.writeUInt32LE(buf.length, 0);
  h.writeUInt32LE(type, 4);
  return Buffer.concat([h, buf]);
};
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, Buffer.concat([header, chunk(json, 0x4e4f534a), chunk(bin, 0x004e4942)]));
console.log("✓", out, `${(bin.length / 1024).toFixed(1)} Ko`);
