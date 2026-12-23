# autoserwis-antosiak-www

Website for Auto Serwis Antosiak, a family car repair shop in Szymany near
Szczytno (Poland). One page for now: a scroll-driven intro with the logo car
on a two-post lift, the two mechanics, services, contact with a map.

## Plan and decisions

The plan, decisions and open questions live in
`~/iCloud/Warsztat Antosiak/strona-www.md` (Polish). Read it before starting
work; record decisions there, not here.

## Working rules

- Commit messages, branch names, PR titles and descriptions in English.
  Site content is in Polish.
- Package manager: bun. Stack: Astro + Tailwind 4, static output.
- Light and dark: tokens use `light-dark()` in `src/styles/global.css`; the
  page follows the system setting until the header's switch picks one
  (`data-motyw` on `<html>`, kept in localStorage `motyw`).
- Motion: every animation sits inside `prefers-reduced-motion:
  no-preference`; scroll-driven ones also inside an `@supports` for
  `animation-timeline`, so without support the page is a plain static page.
- Logo and lift are inline SVG in code, never AI images. No letters in AI
  graphics. People's photos are real, only cut out, faces never regenerated.
- Measure scroll-driven animations on a build (`bun run build && bun run
  preview`), not on the dev server.
