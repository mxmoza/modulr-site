/**
 * VÉHICULES — liste du sélecteur « Année → Marque → Modèle ».
 *
 * Chaque modèle a une plage d'années [première, dernière].
 * Pour ajouter un véhicule : ajoute une ligne dans la bonne marque.
 * Les noms de marque et de modèle doivent être écrits exactement comme
 * dans `vehiculesCompatibles` de data/products.ts pour que les pièces s'affichent.
 */
export type ModeleVehicule = { modele: string; annees: [number, number] };
export type MarqueVehicule = { marque: string; modeles: ModeleVehicule[] };

const NOW = 2026;

export const vehicles: MarqueVehicule[] = [
  { marque: "Acura", modeles: [
    { modele: "Integra", annees: [2023, NOW] },
    { modele: "Integra Type S", annees: [2024, NOW] },
    { modele: "TLX", annees: [2015, NOW] },
    { modele: "TLX Type S", annees: [2021, NOW] },
    { modele: "NSX", annees: [2017, 2022] },
  ] },
  { marque: "Audi", modeles: [
    { modele: "A3", annees: [2015, NOW] },
    { modele: "S3", annees: [2015, NOW] },
    { modele: "RS3", annees: [2017, NOW] },
    { modele: "A4", annees: [2009, NOW] },
    { modele: "S4", annees: [2010, NOW] },
    { modele: "A5", annees: [2010, NOW] },
    { modele: "S5", annees: [2010, NOW] },
    { modele: "RS5", annees: [2013, NOW] },
    { modele: "A6", annees: [2012, NOW] },
    { modele: "S6", annees: [2013, NOW] },
    { modele: "RS6 Avant", annees: [2020, NOW] },
    { modele: "A7", annees: [2012, NOW] },
    { modele: "RS7", annees: [2014, NOW] },
    { modele: "TT", annees: [2008, 2023] },
    { modele: "TT RS", annees: [2012, 2023] },
    { modele: "R8", annees: [2008, 2024] },
    { modele: "Q5", annees: [2009, NOW] },
    { modele: "SQ5", annees: [2014, NOW] },
  ] },
  { marque: "BMW", modeles: [
    { modele: "2 Series", annees: [2014, NOW] },
    { modele: "M2", annees: [2016, NOW] },
    { modele: "3 Series", annees: [2006, NOW] },
    { modele: "M3", annees: [2008, NOW] },
    { modele: "4 Series", annees: [2014, NOW] },
    { modele: "M4", annees: [2015, NOW] },
    { modele: "5 Series", annees: [2008, NOW] },
    { modele: "M5", annees: [2006, NOW] },
    { modele: "X3 M", annees: [2020, NOW] },
    { modele: "Z4", annees: [2009, NOW] },
  ] },
  { marque: "Chevrolet", modeles: [
    { modele: "Camaro", annees: [2010, 2024] },
    { modele: "Corvette", annees: [2005, NOW] },
    { modele: "Silverado", annees: [2007, NOW] },
  ] },
  { marque: "Dodge", modeles: [
    { modele: "Challenger", annees: [2008, 2023] },
    { modele: "Charger", annees: [2006, NOW] },
    { modele: "Durango SRT", annees: [2018, NOW] },
  ] },
  { marque: "Ford", modeles: [
    { modele: "Mustang", annees: [2005, NOW] },
    { modele: "Mustang GT", annees: [2005, NOW] },
    { modele: "Focus ST", annees: [2013, 2018] },
    { modele: "Focus RS", annees: [2016, 2018] },
    { modele: "Fiesta ST", annees: [2014, 2019] },
    { modele: "F-150", annees: [2009, NOW] },
    { modele: "F-150 Raptor", annees: [2010, NOW] },
    { modele: "Bronco", annees: [2021, NOW] },
  ] },
  { marque: "Honda", modeles: [
    { modele: "Civic", annees: [2006, NOW] },
    { modele: "Civic Si", annees: [2006, NOW] },
    { modele: "Civic Type R", annees: [2017, NOW] },
    { modele: "Accord", annees: [2008, NOW] },
    { modele: "S2000", annees: [2000, 2009] },
    { modele: "Fit", annees: [2007, 2020] },
  ] },
  { marque: "Hyundai", modeles: [
    { modele: "Veloster N", annees: [2019, 2022] },
    { modele: "Elantra N", annees: [2022, NOW] },
    { modele: "Kona N", annees: [2022, 2024] },
    { modele: "Ioniq 5 N", annees: [2025, NOW] },
    { modele: "Genesis Coupe", annees: [2010, 2016] },
  ] },
  { marque: "Infiniti", modeles: [
    { modele: "Q50", annees: [2014, NOW] },
    { modele: "Q60", annees: [2014, 2022] },
    { modele: "G37", annees: [2008, 2013] },
  ] },
  { marque: "Kia", modeles: [
    { modele: "Stinger", annees: [2018, 2023] },
    { modele: "Forte GT", annees: [2019, NOW] },
    { modele: "EV6 GT", annees: [2023, NOW] },
  ] },
  { marque: "Lexus", modeles: [
    { modele: "IS", annees: [2006, NOW] },
    { modele: "RC F", annees: [2015, NOW] },
    { modele: "GR86", annees: [2022, NOW] },
  ] },
  { marque: "Mazda", modeles: [
    { modele: "MX-5 Miata", annees: [2006, NOW] },
    { modele: "Mazda3", annees: [2010, NOW] },
    { modele: "Mazdaspeed3", annees: [2007, 2013] },
    { modele: "RX-8", annees: [2004, 2011] },
  ] },
  { marque: "Mercedes-Benz", modeles: [
    { modele: "C-Class", annees: [2008, NOW] },
    { modele: "C63 AMG", annees: [2008, NOW] },
    { modele: "A35 AMG", annees: [2020, NOW] },
    { modele: "CLA 45 AMG", annees: [2014, NOW] },
    { modele: "E-Class", annees: [2010, NOW] },
  ] },
  { marque: "MINI", modeles: [
    { modele: "Cooper S", annees: [2007, NOW] },
    { modele: "John Cooper Works", annees: [2009, NOW] },
  ] },
  { marque: "Mitsubishi", modeles: [
    { modele: "Lancer Evolution", annees: [2003, 2015] },
    { modele: "Lancer Ralliart", annees: [2009, 2015] },
  ] },
  { marque: "Nissan", modeles: [
    { modele: "350Z", annees: [2003, 2009] },
    { modele: "370Z", annees: [2009, 2020] },
    { modele: "Z", annees: [2023, NOW] },
    { modele: "GT-R", annees: [2009, 2024] },
    { modele: "Sentra SR", annees: [2017, NOW] },
  ] },
  { marque: "Porsche", modeles: [
    { modele: "911", annees: [2005, NOW] },
    { modele: "718 Cayman", annees: [2017, NOW] },
    { modele: "718 Boxster", annees: [2017, NOW] },
    { modele: "Macan", annees: [2015, NOW] },
  ] },
  { marque: "Subaru", modeles: [
    { modele: "WRX", annees: [2008, NOW] },
    { modele: "WRX STI", annees: [2008, 2021] },
    { modele: "BRZ", annees: [2013, NOW] },
    { modele: "Impreza", annees: [2008, NOW] },
  ] },
  { marque: "Tesla", modeles: [
    { modele: "Model 3", annees: [2018, NOW] },
    { modele: "Model Y", annees: [2020, NOW] },
  ] },
  { marque: "Toyota", modeles: [
    { modele: "GR86", annees: [2022, NOW] },
    { modele: "86", annees: [2017, 2021] },
    { modele: "GR Supra", annees: [2020, NOW] },
    { modele: "GR Corolla", annees: [2023, NOW] },
    { modele: "Corolla", annees: [2009, NOW] },
    { modele: "Tacoma", annees: [2005, NOW] },
  ] },
  { marque: "Volkswagen", modeles: [
    { modele: "Golf", annees: [2010, NOW] },
    { modele: "Golf GTI", annees: [2006, NOW] },
    { modele: "Golf R", annees: [2012, NOW] },
    { modele: "Jetta GLI", annees: [2006, NOW] },
    { modele: "Arteon", annees: [2019, 2023] },
  ] },
];

/** Années proposées dans le premier menu, de la plus récente à la plus vieille. */
export const vehicleYears: number[] = (() => {
  const min = Math.min(...vehicles.flatMap((m) => m.modeles.map((x) => x.annees[0])));
  const max = Math.max(...vehicles.flatMap((m) => m.modeles.map((x) => x.annees[1])));
  return Array.from({ length: max - min + 1 }, (_, i) => max - i);
})();

const inRange = (y: number, [a, b]: [number, number]) => y >= a && y <= b;

export function makesForYear(year: number): string[] {
  return vehicles.filter((m) => m.modeles.some((x) => inRange(year, x.annees))).map((m) => m.marque);
}

export function modelsFor(year: number, marque: string): string[] {
  return (vehicles.find((m) => m.marque === marque)?.modeles ?? [])
    .filter((x) => inRange(year, x.annees))
    .map((x) => x.modele);
}

export type VehiculeChoisi = { annee: number; marque: string; modele: string };
