import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

// The live gh-pages branch is fetched before this check runs.
const published = execFileSync("git", ["ls-tree", "-r", "--name-only", "origin/gh-pages"], {
  encoding: "utf8"
}).trim().split("\n").filter(Boolean);
if (!published.includes("index.html")) throw new Error("Published baseline is missing its home page.");

const baseline = new Set(published);
const siteRoot = path.resolve("_site");
const errors = [];
const ids = html => new Set([...html.matchAll(/<[^>]*\bid=["']([^"']+)["']/gi)].map(match => match[1]));
const canonical = html => {
  const tag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0] || "";
  return tag.match(/\bhref=["']([^"']+)["']/i)?.[1];
};
const references = html => new Set([...html.matchAll(/\b(?:href|src)=["'](\/writeups\/[^"'?#]*)/gi)].map(match => match[1]));
const outputPath = urlPath => {
  let relative = decodeURIComponent(urlPath.slice("/writeups/".length));
  if (!relative || relative.endsWith("/")) relative += "index.html";
  return relative;
};

let pageCount = 0;
for (const file of published) {
  // The deploy action adds this file; it is not necessarily in Jekyll's output.
  if (file === ".nojekyll") continue;
  const output = path.join(siteRoot, file);
  if (!existsSync(output)) {
    errors.push(`Missing published path: ${file}`);
    continue;
  }
  if (!file.endsWith(".html")) continue;
  pageCount++;
  const oldHtml = execFileSync("git", ["show", `origin/gh-pages:${file}`], {
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024
  });
  const newHtml = readFileSync(output, "utf8");
  const newIds = ids(newHtml);
  for (const id of ids(oldHtml)) {
    if (!newIds.has(id)) errors.push(`Missing anchor in ${file}: #${id}`);
  }
  if (canonical(oldHtml) !== canonical(newHtml)) errors.push(`Canonical URL changed: ${file}`);
  const oldRefs = references(oldHtml);
  for (const ref of references(newHtml)) {
    const target = outputPath(ref);
    // Ignore only pre-existing broken references; new references must resolve.
    if (!existsSync(path.join(siteRoot, target)) && (!oldRefs.has(ref) || baseline.has(target))) {
      errors.push(`Broken local reference in ${file}: ${ref}`);
    }
  }
}

const home = readFileSync(path.join(siteRoot, "index.html"), "utf8");
if (!home.includes("Security Notes")) errors.push("Updated blog identity is missing.");
if (!home.includes('href="https://allakori.github.io/"')) errors.push("Portfolio link is missing.");
if (!home.includes("/writeups/assets/css/portfolio-identity.css")) errors.push("Custom stylesheet link is missing.");

if (errors.length) {
  console.error(`Blog link check failed:\n${errors.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Verified ${published.length - 1} published paths and anchors on ${pageCount} existing HTML pages.`);
}
