// After `astro build`: bundles each page's script, keeps only the Latin fonts, and writes the pages
// and their files (with a content hash in the name) to ../src/chat/static/ui. The gateway serves
// them at /<version>, /pt/<version> and /ui/<file>. build.json records what they were built from.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { build } from 'esbuild';
const OUT = '../src/chat/static/ui', sha = (b) => createHash('sha256').update(b).digest('hex');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const put = (stem, ext, bytes) => { const name = `${stem}-${sha(bytes).slice(0, 8)}${ext}`; fs.writeFileSync(`${OUT}/${name}`, bytes); return `/ui/${name}`; };
const pages = [...fs.readdirSync('dist').filter((f) => f.endsWith('.html')).map((f) => [f, f]), ...fs.readdirSync('dist/pt').map((f) => [`pt/${f}`, f.replace('.html', '-pt.html')])];
for (const [from, to] of pages) {
  let page = fs.readFileSync(`dist/${from}`, 'utf8'), code = '';
  for (const [tag, attributes, body] of [...page.matchAll(/<script type="module"([^>]*)>([\s\S]*?)<\/script>/g)]) {
    const src = /src="\/([^"]+)"/.exec(attributes); page = page.replace(tag, () => '');
    code += src ? `import ${JSON.stringify('./' + src[1])};` : body.replaceAll('"/_astro/', '"./_astro/');
  }
  const out = await build({ stdin: { contents: code, resolveDir: 'dist', loader: 'js' }, bundle: true, format: 'esm', minify: true, legalComments: 'none', write: false });
  const script = put(to.replace(/(-pt)?\.html$/, ''), '.js', out.outputFiles[0].contents);
  page = page.replace(/<link rel="modulepreload"[^>]*>/g, '').replace(/@font-face\s*\{[^}]*\}/g, (face) => (/-latin-(wght|standard)-normal/.test(face) ? face : ''));
  page = page.replace(/\/_astro\/([a-z0-9-]+)\.[\w-]+\.woff2/g, (url, stem) => put(stem, '.woff2', fs.readFileSync(`dist${url}`)));
  page = page.replaceAll('/img/gustavo.jpg', put('gustavo', '.jpg', fs.readFileSync('public/img/gustavo.jpg')));
  const end = page.lastIndexOf('</body>');
  fs.writeFileSync(`${OUT}/${to}`, `${page.slice(0, end)}<script type="module" src="${script}"></script>${page.slice(end)}`);
}
const list = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? list(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const sources = [...list('src'), ...list('public'), 'astro.config.mjs', 'pack.mjs'].sort();
fs.writeFileSync(`${OUT}/build.json`, JSON.stringify({ sources: sha(sources.map((f) => `${f}:${sha(fs.readFileSync(f))}\n`).join('')) }) + '\n');
