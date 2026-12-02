# Landing page: "Los Secretos de la Cocina de Mamá Lena"

Build the single-page Spanish sales page described in the uploaded brief, at the home page, following its copy word for word.

## What gets built
- Sticky launch bar, hero with 3D book + price block (US$ 58 struck, US$ 9.99 today), and the main buy button.
- "Esto es para ti si…" pain-point cards.
- 7 benefit cards (Piel, Cabello, Panza, Noches, Defensas, Piernas, Mañanas) + "Y en cada receta encuentras" chips.
- "¿Quién es Mamá Lena?" story with kitchen photo and AI-persona note.
- Recipe preview card styled like a book page.
- Every remaining section in the brief (gifts, full offer, guarantee, FAQ, final CTA, footer, sticky mobile buy bar), in the brief's order and copy.
- All buy buttons go to one checkout link constant (placeholder "[LINK HOTMART]" until you send the real Hotmart link).

## Look
- Brand colors from the brief (rose, cream, sage, gold, ink) as theme colors.
- Cormorant Garamond headlines, Great Vibes script accents, Lora body text (17–18px on phones).
- Gold dividers with ✦, soft rounded cards, gentle "breathing" buy button (off for reduced-motion users).
- Mobile-first, then tablet/desktop grids.

## Images
- The 4 uploaded images become hosted assets and are placed where they match the brief (offer mockup, covers, etc.).
- Any brief image not uploaded (e.g. kitchen photo, avatar, separate gift covers) gets a temporary stand-in; you can send the originals later.

## Technical details
- Rewrite `src/routes/index.tsx`, split sections into `src/components/landing/*`, constants at the top of the page file.
- Tokens in `src/styles.css`; fonts via `<link>` in `__root.tsx`.
- Page head: Spanish title/description, og tags; root head cleaned of "Lovable App".
- No backend.
