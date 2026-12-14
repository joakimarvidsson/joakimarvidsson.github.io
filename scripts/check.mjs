import { readFileSync, existsSync } from "node:fs";
import { strict as assert } from "node:assert";
const load = (path) => readFileSync("dist/" + path, "utf8");
const pages = [
  "",
  "projects/",
  "products/",
  "lab/",
  "walkthroughs/",
  "research/",
  "about/",
  "writing/",
  "writing/agent-review/",
  "contact/",
  "consulting/",
];
let checked = 0;
for (const page of pages) {
  const html = load(page + "index.html");
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert(
    html.includes('rel="canonical"') && html.includes('property="og:image"'),
  );
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith("https://")) continue;
    const [path, hash] = target.split("#");
    const route = path.slice(1) || (!path ? page : "");
    const file = !route || route.endsWith("/") ? route + "index.html" : route;
    assert(existsSync("dist/" + file), target);
    if (hash) assert(load(file).includes('id="' + hash + '"'), target);
    checked++;
  }
}
assert(load("rss.xml").includes("<item>"));
assert(load("sitemap-index.xml").includes("sitemap-0.xml"));
assert(load("cover.png").length > 1000);
for (const [key, n] of [
  ["cohorts", 20],
  ["brands", 15],
  ["drills", 12],
  ["pilot", 24],
  ["unity", 2],
  ["trajectory", 8],
  ["episodes", 9],
  ["regimes", 3],
  ["finops", 9],
  ["traces", 6],
])
  assert.equal(JSON.parse(load("data/" + key + ".json")).length, n);
assert(!load("research/index.html").includes("undefined"));
console.log(
  pages.length + " pages and " + checked + " internal references checked.",
);
const projectNames = [
  ...load("projects/index.html").matchAll(/aria-label="Source for ([^"]+)"/g),
].map((m) => m[1]);
assert.equal(projectNames.length, 9);
assert.equal(new Set(projectNames).size, 9);
const findings = JSON.parse(load("data/finops.json"));
for (const run of new Set(findings.map(f => f.run).filter(Boolean))) {
  assert(load("research/index.html").includes("Run "+run+". "), "No live description for "+run);
}

const pairs = JSON.parse(load("data/trajectory.json"));
assert.equal(pairs.filter(r=>r.before==="pass" && r.after!=="pass").length,2);
assert.equal(pairs.filter(r=>r.before!=="pass" && r.after==="pass").length,2);
assert.deepEqual(pairs[0].candidate,["inspect","patch","validate","patch","submit"]);
assert.match(load("rss.xml"), /<link>https:\/\/[^<]+\/writing\/agent-review\/<\/link>/);

assert(load("Joakim-Arvidsson-CV.pdf").startsWith("%PDF-"));
const films = JSON.parse(load("walkthroughs/index.json"));
assert.deepEqual(films.map(f=>f.slug),["cost","repair","recovery"]);
for (const {slug, steps} of films) {
  const cues=load("walkthroughs/"+slug+".vtt");
  assert.equal(steps.length,4);
  assert.equal(cues.match(/-->/g).length,4);
  assert(cues.includes("00:00:28.000"));
  for (const step of steps) assert(cues.replace(/\s+/g," ").includes(step.text));
  assert(existsSync("dist/walkthroughs/"+slug+".png"));
}
