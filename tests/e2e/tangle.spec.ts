// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function openCaseStudy(page: Page) {
  await page.goto("/");
  const businessNavigation = page.getByRole("button", { name: /Bom Negócio 0\/5 aprovados/ });
  await businessNavigation.focus();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: /Explorar Empresa A vs B/ }).click();
  await expect(page.getByRole("dialog", { name: /Mesmo setor, mesmas oportunidades/ })).toBeVisible();
}

test("permite abrir um conteúdo com o teclado e mantém o foco no diálogo", async ({ page }) => {
  await openCaseStudy(page);

  const panel = page.getByRole("dialog", { name: /Mesmo setor, mesmas oportunidades/ });
  const closeButton = panel.getByRole("button", { name: "Fechar conteúdo" });
  await expect(closeButton).toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(panel.getByRole("button", { name: "Próximo" })).toBeFocused();
});

test("renderiza a tabela Markdown com colunas e deslocamento seguro", async ({ page }) => {
  await openCaseStudy(page);

  const table = page.locator(".markdown-table-wrap table");
  await expect(table).toHaveCount(1);
  await expect(table.getByRole("columnheader", { name: "Empresa A" })).toBeVisible();
  await expect(table.getByRole("columnheader", { name: "Empresa B" })).toBeVisible();
});

test("mantém a abertura de conteúdo funcional com o movimento pausado", async ({ page }) => {
  await page.goto("/");
  const motionControl = page.getByRole("button", { name: /Movimento/ });
  await expect(motionControl).toHaveAttribute("aria-pressed", "true");
  await motionControl.click();
  await expect(motionControl).toHaveAttribute("aria-pressed", "false");

  await page.getByRole("button", { name: /Bom Negócio 0\/5 aprovados/ }).click();
  await page.getByRole("button", { name: /Explorar Empresa A vs B/ }).click();
  await expect(page.getByRole("dialog", { name: /Mesmo setor, mesmas oportunidades/ })).toBeVisible();
});

test("o percurso guiado avança pela Journey e explica conceitos fora de ordem", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".experience-status")).toContainText("Visão geral");
  await page.getByRole("button", { name: "Percurso guiado" }).click();

  await page.getByRole("button", { name: /Boa Empresa 0\/5 aprovados/ }).click();
  await page.getByRole("button", { name: /Explorar O ADN da empresa/ }).press("Enter");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator(".experience-guidance")).toContainText("o próximo conceito é «Lucro com propósito», em Boa Empresa");

  await page.getByRole("button", { name: /Explorar Lucro com propósito/ }).press("Enter");
  await expect(page.getByRole("dialog", { name: /Porque é que o lucro, sozinho/ })).toBeVisible();
  await page.getByRole("button", { name: "Próximo" }).click();
  await expect(page.getByRole("dialog", { name: /O que faz de alguém uma boa pessoa/ })).toBeVisible();
  await page.getByRole("button", { name: "Próximo" }).click();
  await expect(page.getByRole("dialog", { name: /O que torna um negócio realmente bom/ })).toBeVisible();
});

test("mostra as ligações do conceito e permite navegar por elas", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Bom Ordenado 0\/4 aprovados/ }).click();
  await page.getByRole("button", { name: /Explorar Quanto vale o trabalho/ }).press("Enter");

  const panel = page.getByRole("dialog", { name: /duas pessoas na mesma função/ });
  const relations = panel.getByRole("region", { name: "Ligações" });
  await expect(relations.getByRole("listitem")).toHaveCount(2);
  await expect(relations).toContainText("Procura, margens e setor de atividade");
  await expect(page.locator(".focus-link")).toHaveCount(2);

  await relations.getByRole("button", { name: /Vale a pena\?/ }).click();
  await expect(page.getByRole("dialog", { name: /Seis perguntas a fazer/ })).toBeVisible();
});

test("compara a eficácia real e imaginária numa linha temporal", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Bom Funcionário 0\/4 aprovados/ }).click();
  await page.getByRole("button", { name: /Explorar Real vs imaginária/ }).press("Enter");

  const panel = page.getByRole("dialog", { name: /Quem trabalha mais/ });
  const timeline = panel.locator(".content-timeline");
  await expect(timeline.locator(".timeline-row")).toHaveCount(2);
  await expect(timeline.locator(".timeline-segment.kind-overtime")).toHaveCount(2);
  await expect(timeline.getByRole("region", { name: "Colaborador B", exact: true })).toContainText("3h15");

  const frame = await timeline.boundingBox();
  const lastSegment = await timeline.locator(".timeline-segment.kind-overtime").last().boundingBox();
  expect(lastSegment!.x + lastSegment!.width).toBeLessThanOrEqual(frame!.x + frame!.width);

  await timeline.getByText("Ver cronologia detalhada").click();
  await expect(timeline.getByRole("table", { name: "Colaborador B" })).toContainText("18:00–18:35");
});

test("mostra os títulos do conteúdo com uma hierarquia correta", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Boa Empresa 0\/5 aprovados/ }).click();
  await page.getByRole("button", { name: /Explorar O ciclo virtuoso/ }).press("Enter");

  const panel = page.getByRole("dialog", { name: /cria valor para todos à sua volta/ });
  await expect(panel.getByRole("heading", { level: 2 })).toHaveCount(1);
  await expect(panel.getByRole("heading", { level: 3, name: /não beneficia apenas/ })).toBeVisible();
});

test("reinicia somente o progresso local após confirmação", async ({ page }) => {
  await openCaseStudy(page);
  await page.getByRole("dialog", { name: /Mesmo setor, mesmas oportunidades/ })
    .getByRole("button", { name: "Próximo" })
    .click();

  await page.getByRole("button", { name: "Fechar conteúdo" }).click();

  const resetControl = page.getByRole("button", { name: "Reiniciar progresso" });
  await expect(resetControl).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await resetControl.click();

  await expect(resetControl).toBeHidden();
  await expect(page.getByRole("button", { name: "Certificado 0/27" })).toBeVisible();
});

test("emite o certificado em PDF quando todos os quizzes estão aprovados", async ({ page }) => {
  const { tangleQuizzes } = await import("../../src/assessment/tangleQuizzes");
  const passedProgress = {
    version: 1,
    readNodeIds: tangleQuizzes.map((quiz) => quiz.nodeId),
    attemptsByNodeId: Object.fromEntries(tangleQuizzes.map((quiz) => [quiz.nodeId, [{
      nodeId: quiz.nodeId,
      totalQuestions: 3,
      correctAnswers: 3,
      score: 10,
      passed: true,
      questions: [],
    }]])),
  };
  await page.addInitScript((progress) => {
    localStorage.setItem("tangle.assessment-progress.v1", JSON.stringify(progress));
  }, passedProgress);
  await page.goto("/");

  // The button pulses once the certificate is available; activate it by keyboard.
  await page.getByRole("button", { name: "Emitir certificado" }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "O seu certificado está pronto" });
  await dialog.getByLabel("Nome do participante").fill("João Conceição");
  const downloadPromise = page.waitForEvent("download");
  await dialog.getByRole("button", { name: /Descarregar certificado PDF/ }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe("certificado-tangle-joao-conceicao.pdf");
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(chunk as Buffer);
  expect(Buffer.concat(chunks).subarray(0, 5).toString()).toBe("%PDF-");
});

test("não apresenta violações críticas ou graves de acessibilidade", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  const blockingViolations = results.violations.filter(
    (violation) => violation.impact === "critical" || violation.impact === "serious",
  );

  expect(blockingViolations).toEqual([]);
});

test("mantém a acessibilidade com um conteúdo aberto", async ({ page }) => {
  await openCaseStudy(page);
  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations.filter((violation) => violation.impact === "critical" || violation.impact === "serious"),
  ).toEqual([]);
});


const interfacePanels = [
  ".navigation-legend",
  ".organic-navigation",
  ".interconnections-card",
  ".journey-controls",
  ".experience-header",
  ".experience-guidance",
];

/**
 * Opens every pillar with motion on (the default) and reports nodes covered by
 * panels or left off stage once the camera has settled.
 */
async function findLayoutProblems(page: Page) {
  await page.goto("/");
  const problems: string[] = [];
  for (const pillar of ["Boa Empresa", "Bom Negócio", "Bom Funcionário", "Bom Ordenado", "Boas Práticas", "Boas Pessoas"]) {
    await page.locator(".legend-navigation-item", { hasText: pillar }).first().click();
    await expect(page.locator(".network-node.is-cluster-active").first()).toBeVisible();
    // The camera animates towards the pillar; measure only once it has settled.
    await expect(page.locator(".knowledge-network")).toHaveAttribute("data-camera", "settled");
    problems.push(...await page.evaluate((selectors) => {
      const svg = document.querySelector(".knowledge-network")!;
      const stage = svg.getBoundingClientRect();
      const clipped = getComputedStyle(svg).overflow === "hidden";
      const panels = selectors.flatMap((selector) =>
        [...document.querySelectorAll(selector)].map((element) => element.getBoundingClientRect()),
      ).filter((bounds) => bounds.width > 0 && bounds.height > 0);
      const found: string[] = [];
      for (const node of document.querySelectorAll(".network-node")) {
        const orb = node.querySelector(".node-orb")!.getBoundingClientRect();
        const name = node.getAttribute("aria-label");
        const onStage = orb.left >= stage.left - 1 && orb.right <= stage.right + 1
          && orb.top >= stage.top - 1 && orb.bottom <= stage.bottom + 1;
        if (node.classList.contains("is-cluster-active") && !onStage) found.push(`${name} fora do palco`);
        if (clipped && !onStage) continue;
        for (const panel of panels) {
          const overlapX = Math.min(orb.right, panel.right) - Math.max(orb.left, panel.left);
          const overlapY = Math.min(orb.bottom, panel.bottom) - Math.max(orb.top, panel.top);
          if (overlapX > 4 && overlapY > 4) found.push(`${name} tapado`);
        }
      }
      return found;
    }, interfacePanels));
  }
  return problems;
}

test.describe("em ecrã de portátil", () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test("nenhum painel tapa os nós da rede", async ({ page }) => {
    expect(await findLayoutProblems(page)).toEqual([]);
  });
});

test.describe("em ecrã pequeno", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("enquadra o pilar aberto sem painéis por cima dos nós", async ({ page }) => {
    expect(await findLayoutProblems(page)).toEqual([]);
  });

  test("ajusta as tabelas de comparação à largura do painel", async ({ page }) => {
    await openCaseStudy(page);

    const panel = page.getByRole("dialog", { name: /Mesmo setor, mesmas oportunidades/ });
    const tableWrap = panel.locator(".markdown-table-wrap");
    await page.waitForTimeout(700);
    // Two-column comparisons wrap their text instead of hiding a column.
    const hasHorizontalOverflow = await tableWrap.evaluate(
      (element) => element.scrollWidth > element.clientWidth + 1,
    );
    const panelFitsViewport = await panel.evaluate((element) => {
      const style = getComputedStyle(element);
      const left = Number.parseFloat(style.left);
      const right = Number.parseFloat(style.right);
      const width = Number.parseFloat(style.width);
      return left >= 0 && right >= 0 && width + left + right <= window.innerWidth;
    });

    expect(panelFitsViewport).toBe(true);
    expect(hasHorizontalOverflow).toBe(false);
    const wrapBox = await tableWrap.boundingBox();
    const secondColumn = await tableWrap.getByRole("columnheader", { name: "Empresa B" }).boundingBox();
    expect(secondColumn!.x + secondColumn!.width).toBeLessThanOrEqual(wrapBox!.x + wrapBox!.width + 1);
  });
});
