// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

const assert = require("node:assert/strict");
const test = require("node:test");
const { execFileSync } = require("node:child_process");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const root = join(__dirname, "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const authorship = JSON.parse(read("authorship.json"));

test("the licence, package and notice share the same author and identifier", () => {
  const licence = read("LICENSE");
  assert.match(licence, new RegExp(`Copyright © ${authorship.year} ${authorship.author}`));
  assert.ok(licence.includes(`Identificador de autoria: ${authorship.identifier}`));
  assert.ok(authorship.notice.some((line) => line.includes(authorship.identifier)));

  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.license, "SEE LICENSE IN LICENSE");
  assert.equal(pkg.author, authorship.author);
});

test("every source file carries the authorship line", () => {
  const files = execFileSync("git", ["ls-files", "src", "app", "scripts", "tests"], { cwd: root, encoding: "utf8" })
    .split("\n")
    .filter((file) => /\.(ts|tsx|mjs|js)$/.test(file));
  const missing = files.filter((file) => !read(file).startsWith("// © 2026 David Morato. Todos os direitos reservados."));
  assert.deepEqual(missing, []);
});
