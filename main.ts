// Deal Lantern — a Black Friday deal finder for black-friday-deal-finder-01
// (Node 22, standard library only). The site is this directory's app/
// folder: plain static files a browser opens at app/index.html (ES modules
// and CSS, no build step, nothing loaded over the network), its 35 deals
// held in its own data file, each one found and checked by the maker on
// Black Friday itself, 27 Nov 2026. The program hands the entry in: it
// copies app/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with the vendored make.fun library. Leave
// vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to
// be byte for byte what its own copy writes.
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });

// Guard: an entry without its deal data or its screenshots would ship
// silently, so refuse to build one instead of copying nothing.
if (!existsSync(join(here, "app", "data.js"))) {
  throw new Error("app/data.js is missing; refusing to build an entry with no deals");
}
const shotDir = join(here, "screenshots");
const shots = existsSync(shotDir)
  ? readdirSync(shotDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  : [];
if (shots.length === 0) {
  throw new Error("screenshots/ has no images; take the 4 dossier screenshots first");
}
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(shotDir, join(out, "screenshots"), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
