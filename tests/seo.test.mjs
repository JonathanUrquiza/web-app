import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';

const output = join(process.cwd(), '.next', 'server', 'app');
const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://devurweb.com.ar').origin;
const routes = [
  ['/', 'index.html'],
  ['/devweb', 'devweb.html'],
  ['/promociones', 'promociones.html'],
  ['/promociones/front', 'promociones/front.html'],
  ['/promociones/back', 'promociones/back.html'],
  ['/promociones/web', 'promociones/web.html'],
  ['/privacy', 'privacy.html'],
  ['/terms', 'terms.html']
];
const incompleteRoutes = [
  ['/devweb/proyect', 'devweb/proyect.html'],
  ['/devweb/view', 'devweb/view.html'],
  ['/resume/dashboard', 'resume/dashboard.html']
];

const readOutput = (file) => readFile(join(output, file), 'utf8');

function tagAttributes(html, tag) {
  return [...html.matchAll(new RegExp(`<${tag}\\s+[^>]*>`, 'g'))].map(([element]) =>
    Object.fromEntries([...element.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]))
  );
}

test('sitemap and robots use only the public, indexable routes', async () => {
  const sitemap = await readOutput('sitemap.xml.body');
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, value]) => value);
  assert.deepEqual(locations, routes.map(([path]) => `${origin}${path}`));
  assert.match(await readOutput('robots.txt.body'), new RegExp(`Sitemap: ${origin.replaceAll('.', '\\.')}\\/sitemap\\.xml`));
});

test('each page has its own canonical URL and accurate social URL', async () => {
  for (const [path, file] of [...routes, ...incompleteRoutes]) {
    const html = await readOutput(file);
    const canonical = tagAttributes(html, 'link').filter((tag) => tag.rel === 'canonical');
    assert.equal(canonical.length, 1, path);
    assert.equal(new URL(canonical[0].href).href, new URL(path, origin).href, path);
    const meta = tagAttributes(html, 'meta');
    const socialUrl = meta.find((tag) => tag.property === 'og:url');
    assert.equal(new URL(socialUrl?.content).href, new URL(path, origin).href, path);
    const ogImage = meta.find((tag) => tag.property === 'og:image');
    assert.ok(ogImage?.content, `${path}: missing Open Graph image`);
    assert.equal(new URL(ogImage.content).origin, origin, path);
    const image = meta.find((tag) => tag.name === 'twitter:image');
    assert.equal(new URL(image?.content).origin, origin, path);
    assert.ok(!image.content.includes('opengraph-image.png'), path);
    assert.ok(!html.includes('http://localhost:3000'), path);
  }
});

test('excluded pages remain accessible but are marked noindex, follow', async () => {
  for (const [path, file] of incompleteRoutes) {
    const meta = tagAttributes(await readOutput(file), 'meta');
    assert.equal(meta.find((tag) => tag.name === 'robots')?.content, 'noindex, follow', path);
    const googlebot = meta.find((tag) => tag.name === 'googlebot')?.content;
    assert.ok(!googlebot || googlebot.includes('noindex'), path);
  }
});

test('portfolio pages have distinct titles and social descriptions', async () => {
  const pages = await Promise.all(['devweb.html', 'devweb/proyect.html', 'devweb/view.html'].map(readOutput));
  const titles = pages.map((html) => html.match(/<title>(.*?)<\/title>/)?.[1]);
  const socialTitles = pages.map((html) => tagAttributes(html, 'meta').find((tag) => tag.property === 'og:title')?.content);
  assert.equal(new Set(titles).size, pages.length);
  assert.equal(new Set(socialTitles).size, pages.length);
});

test('homepage and legal pages show the DevurWeb brand and legal links', async () => {
  for (const file of ['index.html', 'privacy.html', 'terms.html']) {
    const html = await readOutput(file);
    assert.match(html, /© 2026 DevurWeb · Jonathan Urquiza/, file);
    assert.match(html, /href="\/privacy"[^>]*>Política de Privacidad</, file);
    assert.match(html, /href="\/terms"[^>]*>Condiciones del Servicio</, file);
  }
});

test('service links describe their destinations', async () => {
  const html = (await readOutput('promociones.html')).replaceAll('<!-- -->', '');
  for (const [path, name] of [
    ['/promociones/front', 'Frontend Development'],
    ['/promociones/back', 'Backend Development'],
    ['/promociones/web', 'Web Completa']
  ]) {
    assert.ok(html.includes(`href="${path}">Ver precios de ${name}</a>`), path);
  }
});

test('homepage exposes project and infrastructure descriptions to crawlers', async () => {
  const html = await readOutput('index.html');
  assert.match(html, /id="proyectos"/);
  assert.match(html, /Marketplace con sistemas distribuidos/);
  assert.match(html, /Sistema de fiscalización electoral/);
  assert.match(html, /Gestión de redes, permisos y puertos/);
});

test('homepage exposes the SRE experience and responsibilities in its main content', async () => {
  const main = (await readOutput('index.html')).split('</main>')[0];
  assert.match(main, /especialista en confiabilidad y operaciones de sistemas/);
  assert.match(main, /Mercado Libre y Mercado Pago/);
  assert.match(main, /Observabilidad y monitoreo de tráfico/);
  assert.match(main, /Gestión de incidentes en tiempo real/);
  assert.match(main, /Automatización e Ingeniería SRE con IA/);
  assert.match(main, /NotebookLM/);
});
