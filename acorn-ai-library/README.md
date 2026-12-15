# Acorn AI image library

459 AI-generated pictures cut from the collages in `~/Downloads/AI Images/`, each labeled with keywords in `index.json`.

**Use only as a fallback.** First look for a real photo (Unsplash, Wikimedia, NASA, etc.). Use one of these only when no fitting real photo exists.

Search: `python3 find.py snowplow storm` (add `-n 20` for more results).

When used in a Daily Acorn story:
- Copy the tile to `math-app/acorn/img/<slug>.jpg`.
- Set `credit` to "AI-generated illustration", and `license` to "AI-generated (The Daily Acorn)". Don't link `page`.
- Never present it as a photo of the real event, people or place. Captions should describe it generally, e.g. "An illustration of a snowplow clearing a road."
- Tiles are about 350–760 px wide: fine for cards, soft as a large hero image.

Left out on purpose: a real politician lookalike, soldiers, protests, election and Capitol scenes, a phone with a real company's logo, a hacker, a real hospital's name sign, and a famous soccer player lookalike. The poster collages were skipped: they were duplicates made of tiny abstract tiles.
