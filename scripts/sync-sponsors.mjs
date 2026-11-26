#!/usr/bin/env node
/**
 * Regenerates sponsors.json from the sponsorkit output in the colyseus.io repo.
 *
 *   node scripts/sync-sponsors.mjs [path/to/sponsorkit/sponsors.json]
 *
 * Run `npm run sponsors` in the colyseus.io repo first to refresh the source.
 * Only name, link, avatar and tier are published: amounts stay out of the
 * public file, and private sponsors are dropped.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(
  process.argv[2] ?? resolve(root, "../colyseus/colyseus.github.io/src/data/sponsors.json"),
);

// Same thresholds as the colyseus.io sponsors section.
function tier(dollars) {
  if (dollars >= 100) return "sponsor";
  if (dollars > 0) return "backer";
  return "past";
}

const order = { sponsor: 0, backer: 1, past: 2 };

const sponsors = JSON.parse(readFileSync(source, "utf8"))
  .filter((s) => s.privacyLevel !== "PRIVATE" && s.sponsor.login !== "?" && s.sponsor.avatarUrl)
  .sort((a, b) => b.monthlyDollars - a.monthlyDollars)
  .map((s) => ({
    name: s.sponsor.name || s.sponsor.login,
    url: s.sponsor.websiteUrl || s.sponsor.linkUrl || `https://github.com/${s.sponsor.login}`,
    // root-relative avatars are logos hosted on colyseus.io
    avatar: s.sponsor.avatarUrl.startsWith("/") ? `https://colyseus.io${s.sponsor.avatarUrl}` : s.sponsor.avatarUrl,
    tier: tier(s.monthlyDollars),
  }))
  .sort((a, b) => order[a.tier] - order[b.tier]);

writeFileSync(resolve(root, "sponsors.json"), JSON.stringify(sponsors, null, 1) + "\n");

const count = (t) => sponsors.filter((s) => s.tier === t).length;
console.log(`sponsors.json: ${count("sponsor")} sponsors, ${count("backer")} backers, ${count("past")} past`);
