#!/usr/bin/env node
// Notifica a IndexNow (Bing, Yandex, Naver, Seznam...) las URLs nuevas o modificadas.
// Ejecútalo DESPUÉS de desplegar: lee el sitemap publicado y la clave tiene que estar ya online.
//
//   pnpm indexnow                 URLs con lastmod de los últimos 7 días
//   pnpm indexnow --days=30       ventana personalizada
//   pnpm indexnow --all           todas las URLs del sitemap
//   pnpm indexnow <url> [<url>]   solo esas URLs
//   pnpm indexnow --dry-run       muestra lo que enviaría sin enviarlo

const SITE = "https://www.baumannzone.dev";
// La clave es pública por diseño: tiene que existir public/<KEY>.txt con la clave dentro.
const KEY = "79d448a9997c192ed099b6af35da7367";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10_000;

const args = process.argv.slice(2);
const flags = args.filter((arg) => arg.startsWith("--"));
const explicitUrls = args.filter((arg) => !arg.startsWith("--"));
const dryRun = flags.includes("--dry-run");
const all = flags.includes("--all");
const days = Number(flags.find((f) => f.startsWith("--days="))?.slice(7) ?? 7);

if (!Number.isFinite(days) || days < 0) {
  console.error("--days tiene que ser un número positivo.");
  process.exit(1);
}

async function getText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} respondió ${res.status}`);
  return res.text();
}

async function urlsFromSitemap() {
  const index = await getText(`${SITE}/sitemap-index.xml`);
  const sitemaps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const since = Date.now() - days * 24 * 60 * 60 * 1000;
  const urls = [];

  for (const sitemap of sitemaps) {
    const xml = await getText(sitemap);
    for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
      const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
      if (!loc) continue;
      if (all || (lastmod && new Date(lastmod).getTime() >= since)) urls.push(loc);
    }
  }
  return urls;
}

const urlList = (explicitUrls.length ? explicitUrls : await urlsFromSitemap()).slice(
  0,
  MAX_URLS,
);

if (urlList.length === 0) {
  console.log(`Nada que enviar: ninguna URL con lastmod en los últimos ${days} días.`);
  process.exit(0);
}

const offSite = urlList.filter((url) => !url.startsWith(`${SITE}/`));
if (offSite.length) {
  console.error(`URLs fuera de ${SITE}:\n${offSite.join("\n")}`);
  process.exit(1);
}

console.log(`${dryRun ? "[dry-run] " : ""}${urlList.length} URL(s):`);
for (const url of urlList) console.log(`  ${url}`);
if (dryRun) process.exit(0);

// La clave tiene que estar online antes de enviar, o IndexNow responde 403.
const keyLocation = `${SITE}/${KEY}.txt`;
const keyRes = await fetch(keyLocation);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`La clave no está publicada en ${keyLocation}. Despliega primero.`);
  process.exit(1);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation, urlList }),
});

// 200 = recibido, 202 = recibido y pendiente de validar la clave.
if (res.status === 200 || res.status === 202) {
  console.log(`IndexNow aceptó el envío (HTTP ${res.status}).`);
} else {
  console.error(`IndexNow respondió HTTP ${res.status}: ${await res.text()}`);
  process.exit(1);
}
