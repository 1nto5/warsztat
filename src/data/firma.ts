/**
 * Company facts, from `~/iCloud/Warsztat Antosiak/strona-www.md` (section
 * "Firma" and "Profil Firmy"). Change them there first.
 */
export const firma = {
  name: "Auto Serwis Antosiak",
  address: { street: "Szymany 20C", postalCode: "12-100", city: "Szczytno", locality: "Szymany" },
  people: [
    { name: "Jarek", role: "właściciel", phone: "504 244 319", href: "tel:+48504244319" },
    { name: "Piotr", role: "syn Jarka", phone: "786 965 185", href: "tel:+48786965185" },
  ],
  /** Monday to Saturday; Sunday only for breakdowns, by phone. */
  hours: { days: "poniedziałek–sobota", opens: "06:30", closes: "22:30", label: "6:30–22:30" },
  /** Pickup of the car from the customer's home, by appointment. */
  pickupKm: 100,
  review: "https://g.page/r/CUld74D0Hqw5EBM/review",
  facebook: "https://www.facebook.com/profile.php?id=61574435565569",
  maps: "https://www.google.com/maps/place/?q=place_id:ChIJszI4IQDxHUcRSV3vgPQerDk",
} as const;

export const mainPhone = firma.people[0];

export const uslugi = [
  { t: "Diagnostyka silnika", d: "Odczyt błędów i szukanie przyczyny." },
  { t: "Naprawy bieżące i główne", d: "Od drobnych napraw po remont silnika." },
  { t: "Rozrząd i sprzęgło", d: "Wymiana rozrządu i sprzęgła." },
  { t: "Skrzynia biegów", d: "Naprawa i wymiana." },
  { t: "Hamulce i zawieszenie", d: "Klocki, tarcze, amortyzatory, wahacze." },
  { t: "Układ wydechowy", d: "Naprawa i wymiana." },
  { t: "Elektryka i akumulator", d: "Instalacja, rozruch, ładowanie." },
  { t: "Wulkanizacja", d: "Wymiana opon i wyważanie kół." },
] as const;
