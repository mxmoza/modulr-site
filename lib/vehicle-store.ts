"use client";

import { useSyncExternalStore } from "react";
import type { VehiculeChoisi } from "@/data/vehicles";

/** Véhicule choisi dans le sélecteur, gardé sur l'appareil (localStorage). */
const KEY = "modulr-vehicle-v1";
const EVENT = "modulr-vehicle";

function read(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export function parseVehicle(raw: string | null): VehiculeChoisi | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    if (typeof v?.annee === "number" && typeof v?.marque === "string" && typeof v?.modele === "string") return v;
  } catch {}
  return null;
}

/** Renvoie la chaîne brute (stable pour React) ; utilise parseVehicle pour l'objet. */
export function useSavedVehicleRaw(): string | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function saveVehicle(v: VehiculeChoisi | null) {
  try {
    if (v) localStorage.setItem(KEY, JSON.stringify(v));
    else localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}
