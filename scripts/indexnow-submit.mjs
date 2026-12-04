#!/usr/bin/env node
// IndexNow submit for https://ridvanuyn.github.io/viral-factory/. Node 18+, no dependencies.
//
// Usage:
//   node scripts/indexnow-submit.mjs --dry-run              # print payload (URLs from dist/sitemap-0.xml)
//   node scripts/indexnow-submit.mjs --dry-run <url> [...]  # print payload for given URLs
//   node scripts/indexnow-submit.mjs <url> [...]            # submit given URLs
//   node scripts/indexnow-submit.mjs                        # submit every <loc> in dist/sitemap-0.xml
//
// Before any submit (also --dry-run), the script GETs the live keyLocation and aborts unless the body
// is exactly the key. RUN ONLY AFTER DEPLOY IS LIVE: the key file must already be served from
// https://ridvanuyn.github.io/viral-factory/ or IndexNow will reject the submission.

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const HOST = "ridvanuyn.github.io";
const BASE_PATH = "/viral-factory";
const KEY = "3ed888239168232d25eb0e8e9c67eeca";
const KEY_LOCATION = `https://${HOST}${BASE_PATH}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10000;

const here = dirname(fileURLToPath(import.meta.url));
const sitemapPath = join(here, "..", "dist", "sitemap-0.xml");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const cliUrls = args.filter((a) => a !== "--dry-run");

async function urlsFromSitemap() {
  const xml = await readFile(sitemapPath, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function checkKeyLocation() {
  const res = await fetch(KEY_LOCATION, { redirect: "manual" });
  const body = (await res.text()).trim();
  if (res.status !== 200 || body !== KEY) {
    throw new Error(
      `key check failed: GET ${KEY_LOCATION} -> HTTP ${res.status}, body ${JSON.stringify(body.slice(0, 80))}; expected the key text. Deploy first.`,
    );
  }
  console.log(`key check OK: ${KEY_LOCATION}`);
}

async function main() {
  const urls = cliUrls.length ? cliUrls : await urlsFromSitemap();
  const bad = urls.filter((u) => !u.startsWith(`https://${HOST}${BASE_PATH}/`));
  if (bad.length) throw new Error(`URLs outside https://${HOST}${BASE_PATH}/: ${bad.join(", ")}`);
  if (urls.length === 0) throw new Error("no URLs to submit");
  if (urls.length > MAX_URLS) throw new Error(`too many URLs (${urls.length} > ${MAX_URLS})`);

  await checkKeyLocation();

  const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls };

  if (dryRun) {
    console.log(`dry run: ${urls.length} URL(s), nothing submitted. Payload:`);
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow POST ${ENDPOINT} -> HTTP ${res.status} ${res.statusText}`);
  console.log(`submitted ${urls.length} URL(s)`);
  if (!res.ok) {
    console.error(await res.text());
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
