// Turns `ng run portfolio:preview` into one self-contained HTML file.
import { build } from 'esbuild';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const dir = 'dist/preview/browser';
const { outputFiles } = await build({
  entryPoints: [`${dir}/main.js`],
  bundle: true,
  format: 'iife',
  minify: true,
  write: false,
  legalComments: 'none',
});
const script = outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

let css = readFileSync(`${dir}/styles.css`, 'utf8');
for (const file of readdirSync(`${dir}/media`)) {
  const data = `data:font/woff2;base64,${readFileSync(`${dir}/media/${file}`).toString('base64')}`;
  css = css.replaceAll(`"./media/${file}"`, `"${data}"`).replaceAll(`./media/${file}`, data);
}

let html = readFileSync('src/index.html', 'utf8')
  .replace(/\s*<base[^>]*>/, '')
  .replace(/\s*<link rel="icon"[^>]*>/, '')
  .replace(
    '<title>Utkarsh Kumar</title>',
    `<title>Utkarsh Kumar portfolio</title>
    <meta name="claude:search" content="A software engineer's personal portfolio website. Visitors press shapes to publish events into a small animated Kafka-style stream, open project case studies with architecture diagrams, try a bill splitter, read a resume, and change colours. Bold marigold design with large type and illustrated project panels.">`,
  )
  .replace('</head>', () => `<style>${css}</style></head>`)
  .replace(
    '<app-root></app-root>',
    () =>
      `<app-root><div class="wrap band"><h1>Utkarsh Kumar</h1><p class="lede">Software engineer, Bangalore. Opening the site.</p></div></app-root>\n    <script>${script}</script>`,
  );
writeFileSync('dist/preview/index.html', html);
console.log(`dist/preview/index.html, ${Math.round(html.length / 1024)} KB`);
