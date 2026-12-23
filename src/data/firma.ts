import type { IkonaUslugi } from "../components/Ikona.astro";

/**
 * Company facts, from `~/iCloud/Warsztat Antosiak/strona-www.md` (section
 * "Firma" and "Profil Firmy"). Change them there first.
 */
export const firma = {
  name: "Auto Serwis Antosiak",
  address: { street: "Szymany 20C", postalCode: "12-100", city: "Szczytno", locality: "Szymany" },
  people: [
    { name: "Jarek", role: "właściciel", plakietka: "ojciec", phone: "504 244 319", href: "tel:+48504244319" },
    { name: "Piotr", role: "syn Jarka", plakietka: "syn", phone: "786 965 185", href: "tel:+48786965185" },
  ],
  /** Monday to Saturday; Sunday only for breakdowns, by phone. */
  hours: { days: "poniedziałek–sobota", opens: "06:30", closes: "22:30", label: "6:30–22:30" },
  /** Pickup of the car from the customer's home, by appointment. */
  pickupKm: 100,
  review: "https://g.page/r/CUld74D0Hqw5EBM/review",
  facebook: "https://www.facebook.com/profile.php?id=61574435565569",
  maps: "https://www.google.com/maps/place/?q=place_id:ChIJszI4IQDxHUcRSV3vgPQerDk",
  /** Directions in Google Maps; on a phone it opens the Maps app. */
  nawigacja:
    "https://www.google.com/maps/dir/?api=1&destination=53.4866112,20.9611006&destination_place_id=ChIJszI4IQDxHUcRSV3vgPQerDk",
} as const;

export const mainPhone = firma.people[0];

/** Services, each with its icon (Ikona.astro). */
export const uslugi = [
  { ikona: "diagnostyka", t: "Diagnostyka silnika" },
  { ikona: "klucz", t: "Naprawy bieżące i główne" },
  { ikona: "rozrzad", t: "Rozrząd i sprzęgło" },
  { ikona: "skrzynia", t: "Skrzynia biegów" },
  { ikona: "hamulce", t: "Hamulce i zawieszenie" },
  { ikona: "wydech", t: "Układ wydechowy" },
  { ikona: "akumulator", t: "Elektryka i akumulator" },
  { ikona: "kolo", t: "Wulkanizacja" },
] as const satisfies readonly { ikona: IkonaUslugi; t: string }[];
