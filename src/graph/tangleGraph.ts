// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import type { Cluster, Connection, Graph, Node } from ".";

const clusterDefinitions = [
  ["boa-empresa", "Boa Empresa"],
  ["bom-negocio", "Bom Negócio"],
  ["bom-funcionario", "Bom Funcionário"],
  ["bom-ordenado", "Bom Ordenado"],
  ["boas-praticas", "Boas Práticas"],
  ["boas-pessoas", "Boas Pessoas"],
  ["interligacoes", "Interligações"],
] as const;

// Each content Node: id, cluster, short name shown in the network, Markdown
// file and the question that opens its panel (stored as the description).
const contentNodes = [
  ["boa-empresa.visao-geral", "boa-empresa", "Lucro com propósito", "visao-geral", "Porque é que o lucro, sozinho, não faz uma boa empresa?"],
  ["boa-empresa.caracteristicas", "boa-empresa", "O ADN da empresa", "caracteristicas", "O que distingue uma empresa onde as pessoas querem ficar?"],
  ["boa-empresa.impacto", "boa-empresa", "O ciclo virtuoso", "impacto", "Como é que uma boa empresa cria valor para todos à sua volta?"],
  ["boa-empresa.parcerias", "boa-empresa", "Fornecedores aliados", "parcerias", "O que transforma um fornecedor num verdadeiro parceiro?"],
  ["boa-empresa.bons-socios", "boa-empresa", "Sócios em sintonia", "bons-socios", "Porque falham tantas sociedades, e quase nunca por falta de competência?"],
  ["bom-negocio.definicao", "bom-negocio", "Mais do que lucro", "definicao", "O que torna um negócio realmente bom?"],
  ["bom-negocio.caracteristicas", "bom-negocio", "Sinais de saúde", "caracteristicas", "Dois negócios com o mesmo lucro: qual deles é melhor?"],
  ["bom-negocio.viabilidade", "bom-negocio", "Vale a pena?", "viabilidade", "Seis perguntas a fazer antes de investir num negócio"],
  ["bom-negocio.gestao", "bom-negocio", "A gestão decide", "gestao", "Porque é que um bom setor não garante um bom negócio?"],
  ["bom-negocio.caso-pratico", "bom-negocio", "Empresa A vs B", "caso-pratico", "Mesmo setor, mesmas oportunidades: porque cresce uma e a outra não?"],
  ["bom-funcionario.definicao", "bom-funcionario", "Zelo e atitude", "definicao", "O que distingue um bom colaborador, além da técnica?"],
  ["bom-funcionario.caracteristicas", "bom-funcionario", "O perfil que conta", "caracteristicas", "Que qualidades fazem a diferença numa equipa?"],
  ["bom-funcionario.beneficios-para-empresa", "bom-funcionario", "Valor para a empresa", "beneficios-para-empresa", "O que ganha uma empresa com bons colaboradores?"],
  ["bom-funcionario.eficacia", "bom-funcionario", "Real vs imaginária", "eficacia", "Quem trabalha mais: quem sai mais tarde?"],
  ["bom-ordenado.definicao", "bom-ordenado", "Mais do que salário", "definicao", "Um bom ordenado é simplesmente um salário alto?"],
  ["bom-ordenado.importancia", "bom-ordenado", "Sentir-se valorizado", "importancia", "O que acontece quando as pessoas não se sentem valorizadas?"],
  ["bom-ordenado.fatores", "bom-ordenado", "Quanto vale o trabalho?", "fatores", "Porque é que duas pessoas na mesma função ganham diferente?"],
  ["bom-ordenado.equilibrio", "bom-ordenado", "Justo e sustentável", "equilibrio", "Como pagar bem sem pôr a empresa em risco?"],
  ["boas-praticas.definicao", "boas-praticas", "Cultura, não regra", "definicao", "Boas práticas são só procedimentos?"],
  ["boas-praticas.beneficios", "boas-praticas", "O retorno", "beneficios", "O que muda quando as boas práticas se tornam hábito?"],
  ["boas-praticas.aplicacao", "boas-praticas", "No dia a dia", "aplicacao", "Onde se aplicam as boas práticas, do atendimento à segurança?"],
  ["boas-praticas.educacao-continua", "boas-praticas", "Aprender sempre", "educacao-continua", "Quem, numa empresa, deve continuar a aprender?"],
  ["boas-praticas.presenca-no-mercado", "boas-praticas", "Visto e lembrado", "presenca-no-mercado", "Basta a empresa existir para ser lembrada?"],
  ["boas-pessoas.definicao", "boas-pessoas", "Uma escolha diária", "definicao", "O que faz de alguém uma boa pessoa no trabalho?"],
  ["boas-pessoas.caracteristicas", "boas-pessoas", "Valores que se veem", "caracteristicas", "Respeito, empatia, honestidade: como se reconhecem?"],
  ["boas-pessoas.impacto", "boas-pessoas", "O efeito contágio", "impacto", "Como é que um bom exemplo se multiplica?"],
  ["interligacoes.introducao", "interligacoes", "Tudo está ligado", "introducao", "Porque é que nenhuma decisão acontece isolada?"],
] as const;

const connections: Connection[] = [
  { id: "empresa-pessoas", sourceNodeId: "boa-empresa.visao-geral", targetNodeId: "boas-pessoas.definicao", direction: "bidirectional", intensity: 1, priority: 1, meaning: "Uma boa empresa valoriza as pessoas e é fortalecida pelas suas atitudes.", animation: "none" },
  { id: "pessoas-negocio", sourceNodeId: "boas-pessoas.impacto", targetNodeId: "bom-negocio.definicao", direction: "bidirectional", intensity: 1, priority: 1, meaning: "Boas pessoas criam relações de confiança que sustentam um bom negócio.", animation: "none" },
  { id: "funcionario-ordenado", sourceNodeId: "bom-funcionario.definicao", targetNodeId: "bom-ordenado.definicao", direction: "bidirectional", intensity: 1, priority: 1, meaning: "A valorização salarial influencia o colaborador e o valor que cria.", animation: "none" },
  { id: "praticas-empresa", sourceNodeId: "boas-praticas.definicao", targetNodeId: "boa-empresa.visao-geral", direction: "bidirectional", intensity: 0.9, priority: 0.9, meaning: "Boas práticas fortalecem a empresa e a sua cultura.", animation: "none" },
  { id: "funcionario-negocio", sourceNodeId: "bom-funcionario.definicao", targetNodeId: "bom-negocio.definicao", direction: "bidirectional", intensity: 0.9, priority: 0.9, meaning: "Os colaboradores e o negócio influenciam-se mutuamente.", animation: "none" },
  { id: "praticas-ordenado", sourceNodeId: "boas-praticas.definicao", targetNodeId: "bom-ordenado.definicao", direction: "bidirectional", intensity: 0.8, priority: 0.8, meaning: "Boas práticas apoiam uma remuneração justa e sustentável.", animation: "none" },
  { id: "empresa-negocio", sourceNodeId: "boa-empresa.visao-geral", targetNodeId: "bom-negocio.definicao", direction: "bidirectional", intensity: 1, priority: 1, meaning: "Uma empresa sustentável cria as condições para um negócio duradouro, e um bom negócio garante os recursos que mantêm a empresa saudável.", animation: "none" },
  { id: "ciclo-empresa-funcionario", sourceNodeId: "boa-empresa.caracteristicas", targetNodeId: "bom-funcionario.definicao", direction: "directed", intensity: 0.9, priority: 0.9, meaning: "Cultura positiva, capacitação e bom ambiente de trabalho atraem e formam bons colaboradores.", animation: "none" },
  { id: "ciclo-valor-remuneracao", sourceNodeId: "bom-funcionario.beneficios-para-empresa", targetNodeId: "bom-ordenado.equilibrio", direction: "bidirectional", intensity: 0.9, priority: 0.9, meaning: "O valor criado pelo colaborador sustenta a remuneração; uma remuneração justa reforça o compromisso que gera esse valor.", animation: "none" },
  { id: "ciclo-ordenado-motivacao", sourceNodeId: "bom-ordenado.importancia", targetNodeId: "bom-funcionario.caracteristicas", direction: "directed", intensity: 0.8, priority: 0.8, meaning: "Motivação e retenção de talento mantêm a proatividade e o compromisso do colaborador.", animation: "none" },
  { id: "ciclo-produtividade-clientes", sourceNodeId: "bom-funcionario.beneficios-para-empresa", targetNodeId: "bom-negocio.caracteristicas", direction: "directed", intensity: 0.9, priority: 0.9, meaning: "Produtividade e qualidade traduzem-se em clientes satisfeitos, rentabilidade e reputação.", animation: "none" },
  { id: "ciclo-resultados-valor", sourceNodeId: "bom-negocio.caracteristicas", targetNodeId: "boa-empresa.impacto", direction: "directed", intensity: 0.9, priority: 0.9, meaning: "Rentabilidade e clientes satisfeitos alimentam o ciclo positivo que cria valor para funcionários, clientes, fornecedores e sócios.", animation: "none" },
  { id: "ciclo-reinvestimento", sourceNodeId: "boa-empresa.impacto", targetNodeId: "boa-empresa.caracteristicas", direction: "directed", intensity: 0.8, priority: 0.8, meaning: "O reinvestimento melhora processos, inovação e condições de trabalho, e o ciclo recomeça.", animation: "none" },
  { id: "socios-pessoas", sourceNodeId: "boa-empresa.bons-socios", targetNodeId: "boas-pessoas.caracteristicas", direction: "bidirectional", intensity: 0.7, priority: 0.7, meaning: "A confiança, a honestidade e o respeito entre sócios são as mesmas qualidades que definem boas pessoas.", animation: "none" },
  { id: "socios-gestao", sourceNodeId: "boa-empresa.bons-socios", targetNodeId: "bom-negocio.gestao", direction: "directed", intensity: 0.8, priority: 0.8, meaning: "Sócios alinhados tomam decisões equilibradas, e é a gestão que decide o sucesso do negócio.", animation: "none" },
  { id: "parcerias-praticas", sourceNodeId: "boa-empresa.parcerias", targetNodeId: "boas-praticas.aplicacao", direction: "bidirectional", intensity: 0.7, priority: 0.7, meaning: "Cumprir prazos, comunicar com transparência e garantir qualidade são boas práticas que sustentam parcerias sólidas.", animation: "none" },
  { id: "praticas-caso-pratico", sourceNodeId: "boas-praticas.beneficios", targetNodeId: "bom-negocio.caso-pratico", direction: "bidirectional", intensity: 0.8, priority: 0.8, meaning: "Menos erros, mais eficiência e clientes satisfeitos explicam a diferença entre a Empresa A e a Empresa B.", animation: "none" },
  { id: "viabilidade-fatores", sourceNodeId: "bom-negocio.viabilidade", targetNodeId: "bom-ordenado.fatores", direction: "directed", intensity: 0.7, priority: 0.7, meaning: "Procura, margens e setor de atividade limitam o que a empresa consegue pagar de forma sustentável.", animation: "none" },
  { id: "competencias-fatores", sourceNodeId: "bom-funcionario.caracteristicas", targetNodeId: "bom-ordenado.fatores", direction: "directed", intensity: 0.7, priority: 0.7, meaning: "Competência, formação e produtividade estão entre os fatores que determinam o ordenado.", animation: "none" },
  { id: "pessoas-funcionario", sourceNodeId: "boas-pessoas.caracteristicas", targetNodeId: "bom-funcionario.caracteristicas", direction: "directed", intensity: 0.8, priority: 0.8, meaning: "A ética profissional e o trabalho em equipa nascem do respeito, da honestidade e da responsabilidade.", animation: "none" },
  { id: "exemplo-cultura", sourceNodeId: "boas-pessoas.impacto", targetNodeId: "boas-praticas.definicao", direction: "bidirectional", intensity: 0.7, priority: 0.7, meaning: "O bom exemplo de cada pessoa transforma as boas práticas numa cultura partilhada, e não numa obrigação.", animation: "none" },
  { id: "interligacoes-ciclo", sourceNodeId: "interligacoes.introducao", targetNodeId: "boa-empresa.impacto", direction: "bidirectional", intensity: 0.8, priority: 0.8, meaning: "O ciclo positivo da boa empresa é o exemplo mais claro de que tudo está ligado.", animation: "none" },
  { id: "interligacoes-propagacao", sourceNodeId: "interligacoes.introducao", targetNodeId: "bom-negocio.caso-pratico", direction: "bidirectional", intensity: 0.8, priority: 0.8, meaning: "As más decisões da Empresa B mostram como um problema se propaga por todo o sistema.", animation: "none" },
  { id: "eficacia-equilibrio", sourceNodeId: "bom-funcionario.eficacia", targetNodeId: "bom-ordenado.equilibrio", direction: "directed", intensity: 0.9, priority: 0.9, meaning: "A remuneração e a progressão devem refletir o valor criado, e não as horas de presença.", animation: "none" },
  { id: "gestao-tempo-eficacia", sourceNodeId: "boas-praticas.aplicacao", targetNodeId: "bom-funcionario.eficacia", direction: "bidirectional", intensity: 0.8, priority: 0.8, meaning: "Gestão do tempo, organização e foco são boas práticas que permitem cumprir o trabalho dentro do horário.", animation: "none" },
  { id: "merito-honestidade", sourceNodeId: "boas-pessoas.caracteristicas", targetNodeId: "bom-funcionario.eficacia", direction: "bidirectional", intensity: 0.7, priority: 0.7, meaning: "Reconhecer o mérito dos colegas e não espalhar versões injustas é uma questão de honestidade e respeito.", animation: "none" },
  { id: "educacao-capacitacao", sourceNodeId: "boas-praticas.educacao-continua", targetNodeId: "boa-empresa.caracteristicas", direction: "bidirectional", intensity: 0.8, priority: 0.8, meaning: "A educação contínua concretiza a capacitação que distingue uma boa empresa.", animation: "none" },
  { id: "educacao-perfil", sourceNodeId: "boas-praticas.educacao-continua", targetNodeId: "bom-funcionario.caracteristicas", direction: "directed", intensity: 0.8, priority: 0.8, meaning: "Aprender sempre alimenta a competência técnica e a vontade de evoluir de cada colaborador.", animation: "none" },
  { id: "presenca-reputacao", sourceNodeId: "boas-praticas.presenca-no-mercado", targetNodeId: "bom-negocio.caracteristicas", direction: "directed", intensity: 0.8, priority: 0.8, meaning: "A presença positiva das pessoas da empresa constrói a reputação e a confiança que distinguem um negócio saudável.", animation: "none" },
  { id: "presenca-socios", sourceNodeId: "boa-empresa.bons-socios", targetNodeId: "boas-praticas.presenca-no-mercado", direction: "directed", intensity: 0.7, priority: 0.7, meaning: "Sócios presentes no mercado dão a cara pela empresa e abrem portas a toda a equipa.", animation: "none" },
];

const relationIdsByNode = new Map<string, string[]>();
for (const connection of connections) {
  for (const nodeId of [connection.sourceNodeId, connection.targetNodeId]) {
    relationIdsByNode.set(nodeId, [...(relationIdsByNode.get(nodeId) ?? []), connection.id]);
  }
}

const nodes: Node[] = contentNodes.map(([id, clusterId, name, fileName, question]) => ({
  id,
  name,
  description: question,
  category: "concept",
  clusterId,
  relationIds: relationIdsByNode.get(id) ?? [],
  visualState: "visible",
  functionalState: "unlocked",
  content: [{ path: `docs/content/${clusterId}/${fileName}.md`, format: "markdown" }],
  questions: [],
  examples: [],
  linkIds: [],
}));

const clusters: Cluster[] = clusterDefinitions.map(([id, name]) => ({
  id,
  name,
  description: name,
  nodeIds: nodes.filter((node) => node.clusterId === id).map((node) => node.id),
}));

export const tangleGraph: Graph = {
  nodes,
  connections,
  clusters,
  journeys: [
    { id: "core-narrative", name: "Narrativa Principal", mode: "linear", nodeIds: ["boa-empresa.visao-geral", "boas-pessoas.definicao", "bom-negocio.definicao", "bom-funcionario.definicao", "bom-ordenado.definicao", "boas-praticas.definicao", "interligacoes.introducao"] },
    { id: "free-exploration", name: "Exploração Livre", mode: "exploratory", nodeIds: nodes.map((node) => node.id) },
  ],
  narrativeTimeline: ["initialization", "introduction", "exploration", "focus", "reflection", "conclusion"],
};
