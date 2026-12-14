/**
 * Build du cahier des charges DeliverGo
 *  1. (optionnel) PlantUML  : diagrams/*.puml  -> diagrams/*.svg   (si PLANTUML_JAR est défini)
 *  2. Playwright/Chromium   : cahier-des-charges.html -> PDF (couverture + corps avec en-tête / pied de page)
 *  3. pdf-lib               : fusion couverture + corps -> DeliverGo-Cahier-des-Charges.pdf
 *
 * Usage :  npm install && npm run build
 *          PLANTUML_JAR=/chemin/plantuml.jar npm run build   (pour régénérer aussi les diagrammes)
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { PDFDocument } = require('pdf-lib');

const ROOT = __dirname;
const HTML = path.join(ROOT, 'cahier-des-charges.html');
const OUTPUT = path.join(ROOT, 'DeliverGo-Cahier-des-Charges.pdf');
const hljs = require('highlight.js/lib/common');

function renderDiagrams() {
  const jar = process.env.PLANTUML_JAR;
  if (!jar) {
    console.log('PLANTUML_JAR non défini : diagrammes SVG existants réutilisés.');
    return;
  }
  const dir = path.join(ROOT, 'diagrams');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.puml')).map((f) => path.join(dir, f));
  execFileSync('java', ['-jar', jar, '-tsvg', '-charset', 'UTF-8', ...files], { stdio: 'inherit' });
  console.log(`${files.length} diagrammes générés.`);
}

const ICON = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'assets', 'delivergo-icon.svg')).toString('base64');

const HEADER = `
  <div style="width:100%;font-family:Inter,Arial,sans-serif;font-size:7.5pt;color:#64748B;
              padding:0 16mm;display:flex;justify-content:space-between;align-items:center;">
    <span style="display:flex;align-items:center;gap:5px;">
      <img src="${ICON}" style="height:12px;width:12px;">
      <b style="color:#1E3A8A">Deliver<span style="color:#F97316">Go</span></b>&nbsp;— Cahier des charges · V1 (document de travail)
    </span>
    <span>EMSI · 4IIR · Développement Mobile</span>
  </div>`;

const FOOTER = `
  <div style="width:100%;font-family:Inter,Arial,sans-serif;font-size:7.5pt;color:#64748B;
              padding:0 16mm;display:flex;justify-content:space-between;align-items:center;">
    <span>Équipe DeliverGo (5 membres) · Encadrante : Pr. Fatima Zahra Fagroud</span>
    <span style="background:#1E3A8A;color:#fff;border-radius:3px;padding:1px 6px;">
      <span class="pageNumber"></span> / <span class="totalPages"></span>
    </span>
  </div>`;

async function renderPdf() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + HTML, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  // 1) Couverture seule, sans marges ni en-tête
  await page.addStyleTag({ content: 'body > *:not(.cover){display:none !important}' });
  const cover = await page.pdf({ format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, pageRanges: '1' });

  // 2) Corps du document, avec en-tête et pied de page
  await page.reload({ waitUntil: 'networkidle' });
  await highlight(page);
  await page.addStyleTag({ content: '.cover{display:none !important} h1.chapter:first-of-type{page-break-before:auto}' });
  const body = await page.pdf({
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: HEADER,
    footerTemplate: FOOTER,
    margin: { top: '20mm', right: '16mm', bottom: '18mm', left: '16mm' },
  });
  await browser.close();

  // 3) Fusion
  const merged = await PDFDocument.create();
  for (const bytes of [cover, body]) {
    const doc = await PDFDocument.load(bytes);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }
  merged.setTitle('DeliverGo — Cahier des charges');
  merged.setAuthor('Youssef Lagmouch, Safwan Mansrit, Ali Idrissi Mamar, Hatim Ennawazi, Amine El Bahraoui');
  merged.setSubject('Cahier des charges — Application mobile DeliverGo (EMSI 4IIR)');
  fs.writeFileSync(OUTPUT, await merged.save());
  console.log(`PDF généré : ${OUTPUT} (${merged.getPageCount()} pages)`);
}

async function highlight(page) {
  // On lit les blocs de code dans la page, on les colore côté Node, puis on réinjecte le HTML.
  const blocks = await page.$$eval('pre code', (nodes) => nodes.map((n) => ({ text: n.textContent, lang: (n.className.match(/language-(\w+)/) || [])[1] })));
  const html = blocks.map(({ text, lang }) =>
    lang && lang !== 'plaintext' && hljs.getLanguage(lang) ? hljs.highlight(text, { language: lang }).value : escapeHtml(text)
  );
  await page.$$eval('pre code', (nodes, values) => nodes.forEach((n, i) => { n.innerHTML = values[i]; }), html);
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

renderDiagrams();
renderPdf().catch((error) => {
  console.error(error);
  process.exit(1);
});
