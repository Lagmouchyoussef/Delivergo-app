# DeliverGo — Cahier des charges

Professional specification document for the DeliverGo mobile app (EMSI · 4IIR · G9/G92 · Développement Mobile).

| File | Content |
|------|---------|
| `DeliverGo-Cahier-des-Charges.pdf` | **Final document** (ready to print / submit) |
| `cahier-des-charges.html` + `styles.css` | Source of the document |
| `diagrams/*.puml` → `diagrams/*.svg` | UML diagrams (PlantUML sources + rendered SVG) |
| `assets/` | Logos used on the cover |

## Logos

Drop the official logos in `assets/` with these exact names, then rebuild:

- `assets/emsi-logo.png` — EMSI logo (a text badge is used while it is missing)
- `assets/delivergo-logo.png` — DeliverGo logo (the placeholder `delivergo-logo.svg` is used while it is missing)

If the DeliverGo logo colours differ from `#0F4C81` / `#FF7A1A`, update `--primary` / `--accent` in `styles.css`
and `_style.iuml` so the document stays consistent with the brand.

## Rebuild the PDF

```bash
cd docs/cahier-des-charges
npm install
npx playwright install chromium        # first time only
npm run build

# To regenerate the UML diagrams too (needs Java + Graphviz + plantuml.jar):
PLANTUML_JAR=/path/to/plantuml.jar npm run build
```
