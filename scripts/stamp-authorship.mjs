// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
//
// Runs after `next build`: writes the authorship notice at the top of every
// exported page (HTML comment) and every published script and stylesheet
// (comment block), so it appears in the source a visitor can inspect.
// The bundler strips comments while minifying, hence this final step.
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const outDir = join(root, "out");
const { notice } = JSON.parse(await readFile(join(root, "authorship.json"), "utf8"));
const comment = `<!--\n${notice.map((line) => `  ${line}`).join("\n")}\n-->\n`;

const codeComment = `/*!\n${notice.map((line) => ` * ${line}`).join("\n")}\n */\n`;

async function filesWith(directory, extensions) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return filesWith(path, extensions);
    return extensions.some((extension) => entry.name.endsWith(extension)) ? [path] : [];
  }));
  return nested.flat();
}

let stamped = 0;
for (const file of await filesWith(outDir, [".html"])) {
  const html = await readFile(file, "utf8");
  if (html.includes(comment)) continue;
  const doctype = /^<!DOCTYPE html>/i.exec(html);
  const updated = doctype
    ? `${doctype[0]}\n${comment}${html.slice(doctype[0].length)}`
    : `${comment}${html}`;
  await writeFile(file, updated);
  stamped += 1;
}

let assets = 0;
for (const file of await filesWith(join(outDir, "_next", "static"), [".js", ".css"])) {
  const code = await readFile(file, "utf8");
  if (code.startsWith(codeComment)) continue;
  await writeFile(file, codeComment + code);
  assets += 1;
}

console.log(`Authorship notice added to ${stamped} page(s) and ${assets} script/style file(s).`);
