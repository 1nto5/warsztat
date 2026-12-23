import type { APIRoute } from "astro";
import { firma, uslugi } from "../data/firma";

/**
 * The page as Markdown for AI assistants (llms.txt), built from the same
 * facts as the page (src/data/firma.ts).
 */
export const GET: APIRoute = ({ site }) => {
  const [jarek, piotr] = firma.people;
  const md = `# ${firma.name}

> Rodzinny warsztat samochodowy w Szymanach koło Szczytna. Prowadzą go ${jarek.name} i jego syn ${piotr.name}. Mechanika, elektryka i wulkanizacja samochodów osobowych wszystkich marek.

## Kontakt

- Adres: ${firma.address.street}, ${firma.address.postalCode} ${firma.address.city}
- Telefon: ${jarek.phone} (${jarek.name}), ${piotr.phone} (${piotr.name})
- Godziny: ${firma.hours.days} ${firma.hours.label}; w niedzielę tylko nagłe awarie, po telefonie
- Po umówieniu odbieramy auto od klienta do ${firma.pickupKm} km

## Usługi

${uslugi.map((u) => `- ${u.t}`).join("\n")}

## Linki

- [Strona](${new URL("/", site)})
- [Mapy Google](${firma.maps})
- [Opinie w Google](${firma.review})
- [Facebook](${firma.facebook})
`;
  return new Response(md, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
