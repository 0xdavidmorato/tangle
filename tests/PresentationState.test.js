// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

const assert = require("node:assert/strict");
const test = require("node:test");

const { TangleEngine } = require("../.test-dist/engine/TangleEngine.js");
const { tangleGraph } = require("../.test-dist/graph/tangleGraph.js");
const {
  createPresentationState,
} = require("../.test-dist/presentation/createPresentationState.js");
const {
  createRadialLayout,
  createRadialClusterLayout,
  networkCenter,
} = require("../.test-dist/presentation/RadialLayout.js");

test("presentation projects focus and relations without hiding graph context", () => {
  const engine = new TangleEngine(tangleGraph);
  engine.dispatch({ type: "focus", nodeId: "boa-empresa.visao-geral" });

  const state = createPresentationState(engine);
  const focusedNode = state.nodes.find(
    (node) => node.id === "boa-empresa.visao-geral",
  );
  const relatedNode = state.nodes.find(
    (node) => node.id === "boas-pessoas.definicao",
  );
  const contextNode = state.nodes.find(
    (node) => node.id === "bom-ordenado.importancia",
  );
  const focusedConnection = state.connections.find(
    (connection) => connection.id === "empresa-pessoas",
  );

  assert.equal(focusedNode.emphasis, "primary");
  assert.equal(focusedNode.clusterName, "Boa Empresa");
  assert.equal(relatedNode.emphasis, "related");
  assert.equal(contextNode.emphasis, "context");
  assert.equal(focusedConnection.emphasis, "primary");
  assert.equal(state.nodes.length, tangleGraph.nodes.length);
  assert.equal(state.clusters.length, tangleGraph.clusters.length);
});

test("presentation reflects session state and journey progress", () => {
  const engine = new TangleEngine(tangleGraph);
  engine.dispatch({ type: "journeyStart", journeyId: "core-narrative" });
  engine.dispatch({
    type: "complete",
    nodeId: "boa-empresa.visao-geral",
  });

  const state = createPresentationState(engine);
  const completedNode = state.nodes.find(
    (node) => node.id === "boa-empresa.visao-geral",
  );

  assert.equal(completedNode.functionalState, "completed");
  assert.equal(state.journey.id, "core-narrative");
  assert.equal(state.journey.currentNodeId, "boas-pessoas.definicao");
  assert.equal(
    state.nodes.find((node) => node.id === "boas-pessoas.definicao")
      .isJourneyCurrent,
    true,
  );
  assert.deepEqual(state.journey.completedNodeIds, [
    "boa-empresa.visao-geral",
  ]);
  assert.equal(
    tangleGraph.nodes.find(
      (node) => node.id === "boa-empresa.visao-geral",
    ).functionalState,
    "unlocked",
  );
});

test("radial layout projects every satellite away from the network center", () => {
  const engine = new TangleEngine(tangleGraph);
  const state = createPresentationState(engine);
  const layout = createRadialLayout(state.nodes, state.clusters);
  const clusterLayout = createRadialClusterLayout(state.clusters);

  for (const [clusterIndex, cluster] of state.clusters.entries()) {
    const root = clusterLayout[clusterIndex];
    assert.ok(root);

    for (const nodeId of cluster.nodeIds) {
      const satellite = layout.find((node) => node.id === nodeId);
      assert.ok(satellite);
      const outwardX = root.x - networkCenter.x;
      const outwardY = root.y - networkCenter.y;
      const satelliteX = satellite.x - root.x;
      const satelliteY = satellite.y - root.y;
      const outwardProjection =
        outwardX * satelliteX + outwardY * satelliteY;

      assert.ok(
        outwardProjection > 0,
        `${satellite.id} must be outside its cluster root`,
      );
    }
  }
});

test("cluster hubs retain their configured positions and identities", () => {
  const engine = new TangleEngine(tangleGraph);
  const state = createPresentationState(engine);
  const layout = createRadialClusterLayout(state.clusters);

  assert.deepEqual(
    layout.map(({ id, x, y, colorIndex }) => ({ id, x, y, colorIndex })),
    [
      { id: "boa-empresa", x: 260, y: 225, colorIndex: 0 },
      { id: "bom-negocio", x: 780, y: 225, colorIndex: 1 },
      { id: "bom-funcionario", x: 780, y: 435, colorIndex: 2 },
      { id: "bom-ordenado", x: 520, y: 540, colorIndex: 3 },
      { id: "boas-praticas", x: 260, y: 435, colorIndex: 4 },
      { id: "boas-pessoas", x: 520, y: 120, colorIndex: 5 },
      { id: "interligacoes", x: 520, y: 495, colorIndex: 6 },
    ],
  );
});

test("radial layout preserves readable spacing and safe bounds", () => {
  const engine = new TangleEngine(tangleGraph);
  const state = createPresentationState(engine);
  const layout = createRadialLayout(state.nodes, state.clusters);

  for (const node of layout) {
    assert.ok(node.x >= 40 && node.x <= 960, `${node.id} x is in bounds`);
    assert.ok(node.y >= 40 && node.y <= 690, `${node.id} y is in bounds`);
  }

  for (const cluster of state.clusters) {
    const clusterNodes = layout.filter(
      (node) => node.clusterId === cluster.id,
    );

    for (let first = 0; first < clusterNodes.length; first += 1) {
      for (let second = first + 1; second < clusterNodes.length; second += 1) {
        const firstNode = clusterNodes[first];
        const secondNode = clusterNodes[second];
        const distance = Math.hypot(
          firstNode.x - secondNode.x,
          firstNode.y - secondNode.y,
        );

        assert.ok(
          distance >= 60,
          `${firstNode.id} and ${secondNode.id} need readable spacing`,
        );
      }
    }
  }
});

const {
  createClusterLinks,
  createFocusRelations,
} = require("../.test-dist/presentation/ConnectionViews.js");

test("cluster links merge connections per pair of pillars and skip excluded clusters", () => {
  const engine = new TangleEngine(tangleGraph);
  engine.dispatch({ type: "focus", nodeId: "bom-funcionario.beneficios-para-empresa" });
  const state = createPresentationState(engine);
  const links = createClusterLinks(state, ["interligacoes"]);

  const ids = links.map((link) => link.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(links.every((link) => link.sourceClusterId !== link.targetClusterId));
  assert.ok(links.every((link) => link.sourceClusterId !== "interligacoes" && link.targetClusterId !== "interligacoes"));

  const salaryLink = links.find((link) => link.id === "bom-funcionario--bom-ordenado");
  assert.ok(salaryLink.connectionIds.length >= 2);
  assert.equal(salaryLink.emphasis, "primary");
  assert.equal(links.find((link) => link.id === "boa-empresa--boas-pessoas").emphasis, "context");
});

test("focus relations describe each connection from the focused node", () => {
  const engine = new TangleEngine(tangleGraph);
  assert.deepEqual(createFocusRelations(createPresentationState(engine)), []);

  engine.dispatch({ type: "focus", nodeId: "bom-ordenado.fatores" });
  const relations = createFocusRelations(createPresentationState(engine));
  assert.deepEqual(
    relations.map((relation) => [relation.node.id, relation.role]).sort(),
    [
      ["bom-funcionario.caracteristicas", "influenced-by"],
      ["bom-negocio.viabilidade", "influenced-by"],
    ],
  );
  assert.ok(relations.every((relation) => relation.meaning.length > 0));

  engine.dispatch({ type: "focus", nodeId: "boa-empresa.impacto" });
  const roles = Object.fromEntries(
    createFocusRelations(createPresentationState(engine)).map((relation) => [relation.node.id, relation.role]),
  );
  assert.equal(roles["boa-empresa.caracteristicas"], "influences");
  assert.equal(roles["interligacoes.introducao"], "mutual");
});

test("node labels never cover another node of the same pillar", () => {
  const engine = new TangleEngine(tangleGraph);
  const state = createPresentationState(engine);
  const layout = createRadialLayout(state.nodes, state.clusters);
  const orbRadius = 26; // node orb (15) plus its aura (11)
  const labelBox = (node) => {
    const width = node.name.length * 5.6;
    const top = node.labelPlacement === "above" ? node.y - 38 : node.y + 30;
    return { left: node.x - width / 2, right: node.x + width / 2, top, bottom: top + 12 };
  };

  for (const node of layout) {
    const box = labelBox(node);
    for (const other of layout) {
      if (other === node || other.clusterId !== node.clusterId) continue;
      const nearestX = Math.max(box.left, Math.min(other.x, box.right));
      const nearestY = Math.max(box.top, Math.min(other.y, box.bottom));
      assert.ok(
        Math.hypot(other.x - nearestX, other.y - nearestY) >= orbRadius,
        `label of ${node.id} covers ${other.id}`,
      );
    }
  }

  const hubs = createRadialClusterLayout(state.clusters);
  for (const node of layout) {
    const hub = hubs.find((candidate) => candidate.id === node.clusterId);
    const box = labelBox(node);
    const nearestX = Math.max(box.left, Math.min(hub.x, box.right));
    const nearestY = Math.max(box.top, Math.min(hub.y, box.bottom));
    assert.ok(
      node.clusterId === "interligacoes" || Math.hypot(hub.x - nearestX, hub.y - nearestY) >= 44,
      `label of ${node.id} covers its pillar hub`,
    );
  }

  const problems = [];
  const drawn = layout.filter((node) => node.clusterId !== "interligacoes");
  for (const node of drawn) {
    const box = labelBox(node);
    for (const other of drawn) {
      if (other === node || other.clusterId === node.clusterId) continue;
      const nearestX = Math.max(box.left, Math.min(other.x, box.right));
      const nearestY = Math.max(box.top, Math.min(other.y, box.bottom));
      if (Math.hypot(other.x - nearestX, other.y - nearestY) < orbRadius) {
        problems.push(`label of ${node.id} covers ${other.id}`);
      }
    }
  }
  for (const node of drawn) {
    for (const other of drawn) {
      if (other.id <= node.id) continue;
      const first = labelBox(node);
      const second = labelBox(other);
      const gap = 6;
      if (first.left < second.right + gap && second.left < first.right + gap
        && first.top < second.bottom + 2 && second.top < first.bottom + 2) {
        problems.push(`${node.id} / ${other.id}`);
      }
    }
  }
  assert.deepEqual(problems, [], "labels must not touch other labels or Nodes");
});

const {
  createCameraFrame,
  fitFrameToAspect,
  fullNetworkFrame,
} = require("../.test-dist/presentation/Camera.js");

test("the camera shows the whole network on large screens and frames the open pillar on small ones", () => {
  const state = createPresentationState(new TangleEngine(tangleGraph));
  const nodes = createRadialLayout(state.nodes, state.clusters);
  const clusters = createRadialClusterLayout(state.clusters);
  const input = { nodes, clusters, excludedClusterIds: ["interligacoes"] };
  const contains = (frame, point) =>
    point.x >= frame.x && point.x <= frame.x + frame.width
    && point.y >= frame.y && point.y <= frame.y + frame.height;

  assert.deepEqual(
    createCameraFrame({ ...input, level: 2, activeClusterId: "bom-negocio", compact: false }),
    fullNetworkFrame,
  );

  const overview = createCameraFrame({ ...input, level: 1, activeClusterId: null, compact: true });
  assert.ok(clusters.filter((cluster) => cluster.id !== "interligacoes").every((cluster) => contains(overview, cluster)));
  assert.ok(overview.width < fullNetworkFrame.width);

  for (const cluster of state.clusters.filter((candidate) => candidate.id !== "interligacoes")) {
    const frame = createCameraFrame({ ...input, level: 2, activeClusterId: cluster.id, compact: true });
    assert.ok(contains(frame, networkCenter), `${cluster.id} keeps the core in view`);
    for (const node of nodes.filter((candidate) => candidate.clusterId === cluster.id)) {
      assert.ok(contains(frame, node), `${node.id} is framed`);
    }
  }
});

test("fitting a frame to the stage keeps its content and centre", () => {
  const frame = { x: 100, y: 50, width: 400, height: 200 };
  for (const aspect of [0.5, 1, 2, 3]) {
    const fitted = fitFrameToAspect(frame, aspect);
    assert.ok(Math.abs(fitted.width / fitted.height - aspect) < 0.01);
    assert.ok(fitted.width >= frame.width - 0.01 && fitted.height >= frame.height - 0.01);
    assert.ok(Math.abs(fitted.x + fitted.width / 2 - 300) < 0.01);
    assert.ok(Math.abs(fitted.y + fitted.height / 2 - 150) < 0.01);
  }
  assert.deepEqual(fitFrameToAspect(frame, 0), frame);
});
