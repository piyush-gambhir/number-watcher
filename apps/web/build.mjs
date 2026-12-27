import process from "node:process";
import { cp, readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const html = await readFile("public/index.html", "utf8");
for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (ref.startsWith("#"))
    assert(html.includes('id="' + ref.slice(1) + '"'), ref);
  else if (!ref.startsWith("https://")) await access("public/" + ref);
}
for (const [, id] of html.matchAll(/aria-controls="([^"]+)"/g))
  assert(html.includes('id="' + id + '"'), id);
await cp("public", ".output", { recursive: true });
