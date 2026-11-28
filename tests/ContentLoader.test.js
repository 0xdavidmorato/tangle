// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

const assert = require("node:assert/strict");
const test = require("node:test");
const { readdir, readFile } = require("node:fs/promises");
const { join, relative, sep } = require("node:path");

const {
  MarkdownContentLoader,
} = require("../.test-dist/content/MarkdownContentLoader.js");
const {
  FileSystemContentSource,
} = require("../.test-dist/infrastructure/content/FileSystemContentSource.js");
const { tangleGraph } = require("../.test-dist/graph/tangleGraph.js");

async function findMarkdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory()
        ? findMarkdownFiles(path)
        : Promise.resolve(path.endsWith(".md") ? [path] : []);
    }),
  );
  return nested.flat();
}

test("markdown loader delegates content retrieval without interpreting it", async () => {
  const reads = [];
  const loader = new MarkdownContentLoader({
    async read(path) {
      reads.push(path);
      return "# Preserved Markdown";
    },
  });
  const reference = {
    path: "docs/content/boa-empresa/visao-geral.md",
    format: "markdown",
  };

  const content = await loader.load(reference);

  assert.deepEqual(reads, [reference.path]);
  assert.equal(content.reference, reference);
  assert.equal(content.body, "# Preserved Markdown");
});

test("filesystem content source reads repository content and rejects traversal", async () => {
  const source = new FileSystemContentSource(process.cwd());
  const body = await source.read(
    "docs/content/boa-empresa/visao-geral.md",
  );

  assert.match(body, /A empresa precisa de ser financeiramente sustentável/);
  await assert.rejects(() => source.read("../outside.md"));
});

test("every content Markdown is mapped exactly once and can be loaded", async () => {
  const root = process.cwd();
  const contentFiles = (await findMarkdownFiles(join(root, "docs/content")))
    .map((path) => relative(root, path).split(sep).join("/"))
    .sort();
  const graphReferences = tangleGraph.nodes
    .flatMap((node) => node.content.map((reference) => reference.path))
    .sort();

  assert.deepEqual(graphReferences, contentFiles);
  assert.equal(new Set(graphReferences).size, graphReferences.length);

  const loader = new MarkdownContentLoader(new FileSystemContentSource(root));
  const loaded = await Promise.all(
    tangleGraph.nodes.flatMap((node) =>
      node.content.map((reference) => loader.load(reference)),
    ),
  );

  assert.ok(loaded.every((content) => content.body.trim().length > 0));
});

const { parseTimeline } = require("../.test-dist/content/Timeline.js");

test("timeline blocks are validated and resolved to minutes of the day", () => {
  const valid = JSON.stringify({
    title: "Dia",
    start: "09:00",
    end: "11:00",
    markers: [{ time: "10:00", label: "Meio" }],
    rows: [{ label: "A", summary: "Resumo", segments: [
      { minutes: 30, kind: "work", label: "Tarefa" },
      { minutes: 15, kind: "distraction", label: "Telemóvel" },
    ] }],
  });
  const timeline = parseTimeline(valid);
  assert.equal(timeline.startOfDay, 540);
  assert.equal(timeline.duration, 120);
  assert.deepEqual(timeline.markers, [{ label: "Meio", at: 60 }]);
  assert.deepEqual(
    timeline.rows[0].segments.map((segment) => [segment.start, segment.end]),
    [[0, 30], [30, 45]],
  );
  assert.equal(timeline.rows[0].minutesByKind.distraction, 15);

  const base = JSON.parse(valid);
  for (const invalid of [
    "not json",
    JSON.stringify({ ...base, end: "08:00" }),
    JSON.stringify({ ...base, start: "9h" }),
    JSON.stringify({ ...base, rows: [] }),
    JSON.stringify({ ...base, rows: [{ ...base.rows[0], segments: [{ minutes: 200, kind: "work", label: "x" }] }] }),
    JSON.stringify({ ...base, rows: [{ ...base.rows[0], segments: [{ minutes: 10, kind: "sleep", label: "x" }] }] }),
  ]) {
    assert.throws(() => parseTimeline(invalid));
  }
});

test("the efficacy timeline matches the figures stated in its Markdown", async () => {
  const markdown = await readFile(join(__dirname, "..", "docs/content/bom-funcionario/eficacia.md"), "utf8");
  const block = /```tangle-timeline\n([\s\S]*?)\n```/.exec(markdown)[1];
  const [a, b] = parseTimeline(block).rows;

  const atWork = (row) => row.segments.at(-1).end - row.minutesByKind.lunch;
  assert.equal(atWork(a), 8 * 60);
  assert.equal(a.minutesByKind.work, 7 * 60 + 40);
  assert.equal(a.minutesByKind.distraction + a.minutesByKind.overtime, 0);
  assert.equal(atWork(b), 9 * 60 + 55);
  assert.equal(b.minutesByKind.work + b.minutesByKind.overtime, 6 * 60 + 40);
  assert.equal(b.minutesByKind.distraction, 3 * 60 + 15);
  assert.equal(b.minutesByKind.overtime, 60 + 55);
  for (const row of [a, b]) {
    const doneBySix = row.segments.filter(
      (segment) => segment.end <= 9 * 60 && /^Tarefa \d( \(conclusão\))?$/.test(segment.label),
    ).length;
    assert.equal(doneBySix, row === a ? 5 : 3);
  }
});
