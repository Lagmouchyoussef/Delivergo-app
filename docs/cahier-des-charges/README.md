# DeliverGo — Cahier des charges

Professional specification document for the DeliverGo mobile app (EMSI · 4IIR · G9/G92 · Développement Mobile, supervised by Pr. Fatima Zahra Fagroud).

| File | Content |
|------|---------|
| `DeliverGo-Cahier-des-Charges.pdf` | **Final document** (ready to print / submit) |
| `cahier-des-charges.html` + `styles.css` | Source of the document |
| `diagrams/*.puml` → `diagrams/*.svg` | Architecture and API connection diagrams (PlantUML sources + SVG) |
| `assets/` | Transparent logos and the app background |

## Logos

The official logos are in `assets/`:

- `assets/emsi-logo.png` — EMSI logo
- `assets/delivergo-logo.png` / `delivergo-logo.svg` — DeliverGo logo (transparent)
- `assets/delivergo-icon.png` / `delivergo-icon.svg` — app icon (transparent)
- `assets/app-background.png` — app background (placeholder: replace it with the team's photo, same name, then rebuild)
- `assets/delivergo-icon.svg` — DeliverGo app icon (also used in the PDF header)

The document palette follows the logo: navy `#1E3A8A`, blue `#2563EB`, orange `#F97316`.

## Rebuild the PDF

```bash
cd docs/cahier-des-charges
npm install
npx playwright install chromium        # first time only
npm run build

# To regenerate the UML diagrams too (needs Java + Graphviz + plantuml.jar):
PLANTUML_JAR=/path/to/plantuml.jar npm run build
```
