# Decisões

Registo das decisões arquiteturais e de produto do TANGLE, com o contexto, a
decisão, a justificação e as consequências. Cada nova decisão é acrescentada
no fim, com a data em que foi tomada.

# 2026-07-14

## Contexto

A primeira rede SVG implementou corretamente as camadas semânticas e o
comportamento de foco, mas a distribuição radial, os controlos periféricos e o
brilho uniforme ainda comunicavam um diagrama técnico. A referência visual
oficial pede uma composição mais espacial, densa e cinematográfica.

## Decisão

O refinamento visual permanece restrito a Presentation e UI. O renderer passa
a privilegiar uma composição assimétrica e estratificada, com luz seletiva,
névoa ambiental, filamentos em planos distintos e interface translúcida
integrada na cena. Graph, Connections, Engine, conteúdo e semântica de foco
não são alterados.

## Justificação

Separar a evolução estética do domínio preserva a arquitetura estabelecida e
permite aproximar a experiência da referência oficial sem inventar
conhecimento ou alterar regras de navegação.

## Consequência

O SVG pode reinterpretar posições, materiais e animações a partir do mesmo
snapshot de Presentation. Elementos atmosféricos continuam explicitamente
decorativos e os requisitos de pausa, movimento reduzido, teclado e contexto
em foco mantêm-se.

---------------------------------------------------------------------

# 2026-07-14

## Decisão

O renderer introduz progressão visual local em três níveis: núcleo TANGLE,
pilares e conteúdos. O núcleo e os hubs de Cluster são elementos interativos;
os seus eventos apenas controlam a revelação visual no componente Experience.
A legenda lateral e os cards de navegação orgânica chamam os mesmos controlos.

## Motivo

A referência oficial define a navegação como parte da composição e apresenta o
núcleo como ponto de entrada para a rede. Esta progressão torna a exploração
legível sem transformar os Clusters em Nodes de domínio ou alterar a Engine.

## Consequência

O estado dos níveis pertence exclusivamente à UI. Foco, relações, Journey e
conteúdo continuam a ser resolvidos pela Engine e Presentation; o Graph não
recebe novos elementos nem Connections artificiais.

---------------------------------------------------------------------
# 2026-07-10

## Decisão

A arquitetura da TANGLE será baseada num Content Renderer.

Os ficheiros Markdown representam apenas o conteúdo.

A responsabilidade de transformar esse conteúdo em interface pertence exclusivamente ao Renderer.

## Motivo

Se o conteúdo conhecer componentes, qualquer alteração visual obriga a modificar a documentação.

Ao separar conteúdo e apresentação, a documentação permanece estável e a interface pode evoluir sem afetar os ficheiros Markdown.

## Consequência

Os ficheiros `.md` nunca referenciam Hero, Graph, Card ou qualquer outro componente.

Toda a decisão sobre como apresentar o conteúdo passa a ser responsabilidade do Renderer.

# 2026-07-10

## Decisão

Os componentes da interface não fazem parte da arquitetura da TANGLE.

Hero, Graph, Comparison, Diagram, Quote e quaisquer outros componentes são apenas elementos de apresentação.

## Motivo

Componentes existem para resolver necessidades específicas de interface.

Confundi-los com a arquitetura leva a alterações constantes durante o desenvolvimento e dificulta a evolução do projeto.

## Consequência

Adicionar, remover ou substituir um componente não altera a arquitetura do TANGLE.

A arquitetura permanece estável independentemente da evolução da interface.

# 2026-07-10

## Decisão

A seleção do componente de interface será determinada pelo Renderer com base no tipo de conteúdo.

## Motivo

O mesmo conteúdo pode necessitar de apresentações diferentes consoante o contexto.

Centralizar esta decisão no Renderer evita lógica distribuída e mantém um único ponto de responsabilidade.

## Consequência

O desenvolvimento passa a consistir em implementar ou melhorar componentes existentes, sem alterar a estrutura documental nem a arquitetura do projeto.

# 2026-07-10

## Decisão

Após o início do desenvolvimento, nenhuma decisão arquitetural poderá ser alterada sem uma revisão explícita da arquitetura.

## Motivo

Alterações arquiteturais durante a implementação provocam reestruturações, retrabalho e perda de consistência.

A arquitetura deve servir como contrato para todo o desenvolvimento.

## Consequência

Durante a implementação, todas as soluções deverão respeitar a arquitetura definida.

Novas ideias ou melhorias ficam registadas para uma futura revisão arquitetural, não sendo incorporadas automaticamente na versão em desenvolvimento.

# Data: 2026-07-10

## Decisão

A Timeline passa a representar formalmente a progressão funcional da experiência do utilizador dentro do TANGLE.

Foram definidos os seguintes estados:

- initialization
- introduction
- exploration
- focus
- reflection
- conclusion

A `TangleEngine` será a única responsável por gerir a evolução entre estes estados através de `EngineEvent`.

## Motivo

O projeto necessita de um ciclo de vida bem definido para que a Engine possa controlar a experiência de navegação de forma previsível.

Documentar esta decisão antes da implementação garante que o comportamento da Engine será orientado pela documentação, conforme estabelecido no projeto.

## Consequência

A implementação da `TangleEngine` deverá respeitar esta sequência de estados.

As regras específicas de transição entre estados serão implementadas posteriormente, mantendo esta decisão como referência.

---------------------------------------------------------------------

# Data: 2026-07-10

## Decisão

A `TangleEngine` avança automaticamente para a próxima etapa da Timeline sempre que recebe o evento `timelineChange`.

A ordem das transições segue a sequência definida pela Timeline:

- initialization
- introduction
- exploration
- focus
- reflection
- conclusion

O evento não transporta informação sobre o destino da transição. Cabe exclusivamente à `TangleEngine` determinar a próxima etapa.

## Motivo

A Timeline representa um fluxo linear previamente definido.

Centralizar esta responsabilidade na `TangleEngine` evita duplicação de lógica e garante um comportamento consistente em toda a aplicação.

## Consequência

O `EngineEvent` permanece simples.

A `TangleEngine` passa a ser responsável por conhecer e aplicar a sequência de estados da Timeline.

---------------------------------------------------------------------
# Data: 2026-07-10

## Decisão

A `Timeline` passa a representar o histórico das etapas percorridas pela `TangleEngine` durante a execução.

Cada transição adiciona a nova `TimelineStage` ao histórico, preservando todas as etapas anteriormente percorridas.

A propriedade `currentStage` permanece responsável por representar a etapa atual da execução.

## Motivo

A etapa atual e o histórico possuem responsabilidades distintas.

A `currentStage` permite à `TangleEngine` conhecer rapidamente o estado atual, enquanto a `Timeline` mantém um registo cronológico da evolução da experiência.

Esta separação elimina ambiguidades e evita que a `Timeline` seja utilizada para determinar o estado atual.

## Consequência

A `TangleEngine` deverá atualizar simultaneamente a `currentStage` e a `Timeline` sempre que ocorrer uma transição.

A `Timeline` passará a conter todas as etapas percorridas desde a inicialização da Engine, preservando a ordem em que ocorreram.

---------------------------------------------------------------------

# Data: 2026-07-10

## Decisão

Os `EngineEvent` representam intenções de interação com o TANGLE.

Cada evento possui uma responsabilidade única e é interpretado exclusivamente pela `TangleEngine`.

Nesta fase do projeto, apenas o evento `timelineChange` possui comportamento implementado.

Os restantes eventos serão implementados de forma incremental, à medida que as respetivas responsabilidades forem documentadas.

## Motivo

A implementação da Engine será orientada por eventos.

Documentar previamente a responsabilidade de cada evento evita ambiguidades e garante que cada comportamento é implementado de forma consistente com a arquitetura do projeto.

## Consequência

Novos comportamentos da `TangleEngine` apenas poderão ser implementados após a definição da responsabilidade do respetivo `EngineEvent`.

---------------------------------------------------------------------
# Data: 2026-07-10

## Decisão

O evento `focus` representa a seleção de um `Node` pelo utilizador.

A `TangleEngine` passa a controlar qual o `Node` atualmente focado.

Apenas um `Node` pode estar focado em simultâneo.

## Motivo

O foco é um dos comportamentos fundamentais da navegação no TANGLE.

Centralizar esta responsabilidade na `TangleEngine` garante consistência durante a exploração do conhecimento.

## Consequência

A `TangleEngine` passará a manter uma referência ao `Node` atualmente focado.

Os restantes comportamentos relacionados com foco serão implementados de forma incremental.

---------------------------------------------------------------------
# Data: 2026-07-24

## Contexto

O TANGLE passa a incluir o tema "Boas Pessoas", com conteúdo próprio sobre
definição, características e impacto. A expansão deve manter o Graph como
fonte de verdade e tornar as relações com os restantes pilares visíveis.

## Decisão

É criado o Cluster `boas-pessoas`, com os Nodes `definicao`,
`caracteristicas` e `impacto`. Os conteúdos são armazenados em
`docs/content/boas-pessoas` e os Nodes são ligados a Boa Empresa e Bom
Negócio, formando uma sequência visual exterior sem cruzamentos.

A narrativa principal introduz "Boas Pessoas" após "Boa Empresa" e antes de
"Bom Negócio".

## Justificação

As pessoas são um elemento central das organizações e o novo Cluster permite
explorar esse tema sem misturar conteúdo nos componentes ou alterar a Engine.
As ligações explicitam que comportamentos individuais ligam a cultura da
empresa à sustentabilidade do negócio.

## Consequência

O Graph passa a ter sete Clusters e vinte e dois Nodes. A exploração livre
inclui os novos Nodes automaticamente; a narrativa linear passa também pelo
Node de definição de Boas Pessoas.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

O primeiro Node de cada Cluster também era usado como hub visual do pilar. Isso
sobrepunha o nome do Cluster ao conteúdo, colocava “Características” sobre “Boa
Empresa” e comprimia Clusters com mais Nodes, como “Bom Negócio”.

## Decisão

Presentation passa a calcular hubs visuais de Cluster separados dos Nodes de
conteúdo. Os hubs representam apenas agrupamento e não são adicionados ao
Graph. Todos os Nodes reais, incluindo o primeiro de cada Cluster, são
satélites externos e continuam interativos.

O raio e a abertura do leque são proporcionais à quantidade de Nodes. O layout
garante pelo menos 60 px entre Nodes do mesmo Cluster e usa um viewBox com
margem adicional para rótulos, halos e ícones.

## Justificação

A separação reflete corretamente a hierarquia Graph → Cluster → Node e reserva
espaço próprio para os nomes dos pilares. Regras proporcionais e testes de
distância substituem ajustes frágeis por conteúdo específico.

## Consequência

O renderer apresenta seis hubs principais e dezanove Nodes de conteúdo. Novos
Nodes aumentam automaticamente a abertura do respetivo Cluster, sem exigir
coordenadas manuais ou alterar o domínio.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

O primeiro workflow de Pages falhou em npm ci porque a versão de npm fornecida
pelo runner Node 22 interpretou dependências opcionais multiplataforma de forma
diferente da versão usada para gerar o lockfile.

## Decisão

O workflow instala npm 11.6.1 antes de executar npm ci, igualando a versão do
ambiente de desenvolvimento que validou e gerou package-lock.json.

## Justificação

Fixar o resolvedor torna a instalação reproduzível entre Windows e Linux sem
adicionar dependências transitivas ao domínio do projeto nem editar
manualmente o lockfile.

## Consequência

Alterações futuras da versão npm deverão atualizar workflow e lockfile na mesma
mudança.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

Ativar GitHub Pages não publicava o TANGLE porque o repositório continha uma
aplicação Next sem exportação estática, sem prefixo para o subdiretório
/tangle e sem workflow de deploy.

## Decisão

O TANGLE usa o static export oficial do Next para gerar out/. Em GitHub
Actions, basePath e assetPrefix recebem /tangle; no desenvolvimento local
permanecem vazios.

Um workflow acionado por push para main executa instalação reproduzível,
testes, build, upload do artefacto out/ e deploy através das actions oficiais
configure-pages, upload-pages-artifact e deploy-pages.

## Justificação

GitHub Pages serve apenas ficheiros estáticos e o projeto atual não necessita
de funções dinâmicas no servidor depois do build. O prefixo condicional mantém
assets corretos em https://0xdavidmorato.github.io/tangle/ sem alterar a
experiência local.

## Consequência

Cada push para main publica automaticamente uma versão testada. Funcionalidades
futuras que dependam de runtime de servidor deverão usar infraestrutura externa
ou motivar uma revisão explícita desta decisão de alojamento.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

O SVG apresentava hydration mismatch porque servidor e navegador produziam
diferenças na última casa decimal de cálculos trigonométricos. Em alguns
ambientes, a preferência global de movimento também ocultava toda a energia,
sem deixar ao utilizador uma forma explícita de a reativar.

## Decisão

Todas as coordenadas e control points do layout são convertidos para números
canónicos com quatro casas decimais antes da renderização.

A experiência inicia com movimento ativo e oferece um controlo persistente na
sessão para pausar ou reativar animações. O modo pausado remove os trilhos e
ondas e suspende as restantes animações.

## Justificação

Valores canónicos garantem HTML idêntico no SSR e na hidratação. Um controlo
visível torna o estado do movimento compreensível e permite ao utilizador
escolher entre a atmosfera viva pretendida e uma experiência estática.

## Consequência

O renderer deixa de produzir diferenças de precisão entre servidor e cliente.
A animação não desaparece silenciosamente por configuração externa; pode ser
pausada e retomada diretamente na interface.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

As partículas de energia baseadas em SVG animateMotion apareciam inicialmente,
mas podiam deixar de animar depois da hidratação ou em combinações específicas
de navegador. A densidade periférica também permanecia abaixo da sensação
neural da referência visual.

## Decisão

O fluxo de energia passa a usar caminhos SVG sobrepostos animados por CSS com
stroke-dashoffset. Cada caminho mantém duração e fase próprias, mas já não
depende de SMIL.

Cada Cluster recebe ainda um halo respiratório e uma micro-rede atmosférica de
oito pontos e filamentos. Esses elementos são decorativos, ficam marcados como
não interativos e não são adicionados ao Graph nem tratados como Connections.

## Justificação

Animações CSS em propriedades de stroke permanecem estáveis durante hidratação
e permitem representar vários pontos luminosos ao longo do mesmo caminho. As
micro-redes aproximam a composição da densidade orgânica pretendida sem
inventar conhecimento ou relações.

## Consequência

O renderer deixa de emitir animateMotion. A preferência por movimento reduzido
continua a remover trilhos e ondas. Malha ambiental, micro-rede estrutural e
Connections de domínio mantêm estilos visualmente distintos.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

Os Nodes secundários eram posicionados com um ângulo oposto ao vetor radial do
Cluster, fazendo-os crescer em direção ao centro. Os Nodes também não possuíam
iconografia e a sensação de vida dependia apenas de brilho estático.

## Decisão

O layout radial passa a ser uma função pura da Presentation. Cada satélite é
projetado num leque centrado no vetor exterior do seu Cluster e limitado ao
viewBox. Um teste matemático verifica que a projeção de cada satélite em
relação ao centro é positiva.

A iconografia SVG pertence exclusivamente à UI. Pilares recebem variantes
visuais por posição de Cluster e conteúdos recebem variantes por posição
interna, sem adicionar significado ou texto ao domínio.

O núcleo usa um ritmo de dois batimentos e ondas de propagação. Partículas de
energia percorrem apenas filamentos estruturais e Connections existentes. Com
movimento reduzido, partículas e ondas são removidas.

## Justificação

Extrair o layout torna a composição testável e independente do SVG. A
iconografia melhora reconhecimento sem colocar componentes no Graph. Vincular
energia a relações existentes faz com que a animação comunique estrutura e
influência, em vez de ser um efeito arbitrário.

## Consequência

Alterações futuras de distribuição radial podem ser validadas sem renderizar a
Interface. Todos os Nodes possuem símbolo, os conceitos expandem-se para fora
dos pilares e o sistema transmite atividade contínua respeitando
acessibilidade.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

O renderer precisava representar a hierarquia Graph → Clusters → Nodes e
distinguir ligações estruturais de Connections de domínio. Também era
necessário garantir que novos Markdown não ficassem esquecidos fora do Graph.

## Decisão

Presentation passa a incluir os Clusters no snapshot, preservando apenas
identidade, nome e Node IDs. O renderer usa três camadas distintas:

- malha ambiental decorativa, sem significado de domínio;
- filamentos estruturais entre o núcleo, Clusters e os seus Nodes;
- Connections do Graph, com destaque e fluxo próprios.

A cobertura de conteúdo é uma invariante testada bidirecionalmente: todos os
Markdown de docs/content aparecem exatamente uma vez no Graph e todas as
referências são carregáveis e não vazias.

## Justificação

Separar as camadas evita apresentar decoração ou pertença a Cluster como se
fossem influências de domínio. Expor Clusters pela Presentation impede a UI de
consultar ou reconstruir diretamente a organização do Graph. A paridade
automática protege a escalabilidade baseada em dados.

## Consequência

Adicionar ou remover conteúdo exige atualizar o Graph na mesma alteração. O
renderer pode aumentar densidade, profundidade e movimento sem inventar
Connections. A composição visual continua substituível e independente da
Engine.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

Os Nodes referenciam Markdown, mas nenhuma camada carrega o recurso. Além
disso, o projeto precisa de um primeiro renderer executável sem permitir que a
tecnologia escolhida determine Engine, Graph ou Presentation.

## Decisão

O carregamento de conteúdo usa um ContentLoader independente da origem e um
ContentSource injetável. A implementação inicial de Infrastructure lê ficheiros
relativos à raiz configurada e rejeita caminhos que escapem dessa raiz. O
loader devolve Markdown sem o interpretar; a transformação visual pertence ao
renderer.

O primeiro renderer restaura Next.js 16 e React 19, presentes no commit inicial
do projeto. A rede será desenhada inicialmente com SVG, DOM e CSS a partir do
snapshot de Presentation. react-markdown transforma o corpo Markdown em React
sem permitir HTML bruto. Nenhuma biblioteca de grafos ou WebGL será adicionada
até existir uma necessidade que SVG não satisfaça.

## Justificação

A abstração de origem permite substituir filesystem por HTTP, CMS ou conteúdo
empacotado sem alterar domínio ou Presentation. Next e React preservam a
continuidade tecnológica do repositório. SVG fornece interação, acessibilidade,
animação e teste com uma superfície menor para a primeira experiência.

## Consequência

Código de filesystem fica confinado a Infrastructure e executa apenas no
servidor. Componentes não leem ficheiros diretamente nem duplicam texto. Um
futuro renderer WebGL poderá consumir o mesmo snapshot e os mesmos eventos sem
alterar Graph ou Engine.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

A arquitetura define Presentation como a fronteira que adapta Engine e Graph
para a Interface, mas ainda não existia um contrato concreto. Sem essa
fronteira, uma futura UI teria de interpretar foco, relações, Journey e estados
funcionais diretamente.

## Decisão

Presentation expõe um snapshot semântico e somente de leitura criado a partir
da Engine. O snapshot contém etapa, Timeline, Nodes, Connections, conteúdo,
estado funcional e progresso da Journey. A atenção visual é expressa apenas
pelos níveis primary, related e context.

O snapshot não contém posições, cores, dimensões, movimentos, câmara,
partículas ou decisões de framework.

## Justificação

Uma projeção semântica permite que qualquer tecnologia visual represente o
mesmo comportamento sem duplicar regras da Engine. Manter todos os Nodes no
snapshot preserva a regra de que o utilizador não perde a perceção da rede
completa durante o foco.

## Consequência

A Interface consome Presentation e envia intenções à Engine. Renderers podem
interpretar os níveis de atenção de formas diferentes, desde que mantenham o
contexto visível e não alterem o domínio.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

O Graph define estados iniciais nos Nodes, mas a experiência também necessita
de estado mutável por sessão. Mutar diretamente o Graph misturaria conhecimento
com histórico de execução. Journey e vários eventos estavam modelados sem
regras completas, impedindo implementações futuras previsíveis.

## Decisão

A Engine mantém uma cópia dos estados funcionais dos Nodes para a sessão e
expõe consultas sem alterar o Graph. Eventos que alteram Nodes passam a
transportar nodeId. As transições válidas, o reset, as invariantes e o ciclo de
vida das Journeys ficam definidos em docs/ENGINE_RULES.md.

Journeys lineares avançam quando o Node atual é concluído; Journeys
exploratórias acumulam conclusões sem impor ordem. Uma Journey ativa limita o
foco aos Nodes que lhe pertencem e, no modo linear, ao Node atual.

## Justificação

Separar configuração de execução preserva o Graph como fonte de verdade
reutilizável e permite criar várias sessões sobre o mesmo conhecimento. Um
contrato comportamental explícito evita que Interface, Presentation ou futuros
eventos decidam regras de progressão.

## Consequência

Configurações inválidas falham na construção da Engine. locked e completed não
são alterados sem uma regra explícita; o primeiro permanece bloqueado e o
segundo é terminal durante a sessão. Eventos de interação visual permanecem
neutros até as regras correspondentes serem documentadas.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

O evento `focus` já seleciona um Node, mas a Engine ainda não disponibiliza o
contexto das suas relações. Isso deixaria a futura Presentation responsável
por percorrer o Graph e decidir quais Connections respondem ao foco, apesar de
essa seleção ser comportamento da experiência. O evento `blur` já pertence ao
contrato, mas não possui comportamento definido.

## Decisão

Ao aceitar um evento `focus`, a `TangleEngine` passa a expor, além do Node
focado, as Connections incidentes nesse Node e os Nodes existentes no extremo
oposto dessas Connections. Relações direcionadas e bidirecionais pertencem ao
contexto quando o Node focado é qualquer um dos seus extremos.

O evento `blur` limpa atomicamente o Node focado e todo o contexto relacional.
Pedidos de foco inválidos continuam a preservar integralmente o contexto
atual.

## Justificação

As Connections representam influências e a especificação determina que um
conceito nunca deve aparecer isolado. Resolver o contexto na Engine impede a
duplicação dessa regra na Interface, mantém o Graph como fonte de verdade e
permite que a Presentation apenas represente o estado recebido.

## Consequência

A Engine expõe `focusedConnections` e `relatedNodes` como coleções somente de
leitura. Não altera Nodes nem Connections do Graph; apenas mantém referências
aos elementos que compõem o contexto da sessão atual. A forma visual de
destacar esse contexto continua a pertencer à Presentation.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

A `TangleEngine` codificava a ordem da Timeline num `switch`, apesar de a
narrativa já pertencer ao Graph. Isso obrigaria a alterar a Engine para mudar
um percurso narrativo.

## Decisão

A Engine inicializa na primeira etapa de `graph.narrativeTimeline` e avança
para a etapa seguinte dessa sequência ao receber `timelineChange`. A narrativa
do Graph deve conter pelo menos uma etapa; uma narrativa vazia é inválida.

## Justificação

A progressão é comportamento da Engine, mas a ordem é conhecimento do Graph.
Esta separação permite reutilizar a mesma Engine com narrativas diferentes.

## Consequência

Ao chegar à última etapa, a Engine preserva o estado e o histórico atuais.
Uma configuração sem narrativa falha na inicialização, antes de iniciar uma
experiência inconsistente.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

O domínio e os conteúdos Markdown estavam definidos, mas ainda não existia uma
instância do Graph que os ligasse de forma navegável.

## Decisão

O Graph inicial será uma definição de dados em `src/graph/tangleGraph.ts`.
Cada ficheiro de `docs/content` corresponde a um Node do seu Cluster. As
Connections iniciais representam apenas as interligações descritas em
`PROJECT.md`; a jornada linear usa os Nodes introdutórios dos seis pilares e a
exploratória disponibiliza todos os Nodes.

## Justificação

Centralizar o mapeamento torna o conhecimento auditável, evita texto duplicado
e permite acrescentar conteúdo por extensão de dados, sem alterar a Engine ou
a interface.

## Consequência

O Graph passa a ser uma fonte concreta de conhecimento. Novas relações só
devem ser acrescentadas quando a respetiva influência for documentada.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

Os Nodes já são proprietários do conteúdo, mas `content: string[]` não
descrevia se cada valor era texto, caminho ou outro recurso. Os conteúdos
existentes do TANGLE estão em ficheiros Markdown separados da interface.

## Decisão

`Node.content` passa a conter `ContentReference`. Nesta fase, cada referência
possui `path`, relativo à raiz do projeto, e `format: "markdown"`.

## Justificação

O domínio identifica o conteúdo sem o carregar, interpretar ou decidir como
apresentá-lo. Assim, o Graph mantém-se como fonte de verdade e o Content
Renderer continua responsável por transformar Markdown em interface.

## Consequência

O carregamento de ficheiros e a conversão Markdown pertencem a uma futura
camada de infraestrutura/conteúdo. Novos formatos poderão ser acrescentados
por extensão ao tipo de referência, sem alterar Nodes existentes.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

O `Graph` declarava uma timeline como `string[]`, enquanto a `TangleEngine`
já utiliza `Timeline` para o histórico das etapas efetivamente percorridas.
Ambas as responsabilidades recebiam o mesmo nome, embora uma seja
conhecimento narrativo e a outra estado de execução.

## Decisão

O Graph passa a expor `narrativeTimeline`, uma sequência imutável de
`GlobalState` que define a narrativa disponível para a experiência. A
`Timeline` da Engine permanece o histórico mutável da execução.

## Justificação

A sequência narrativa pertence ao conhecimento reutilizável do TANGLE; o
histórico pertence à sessão em curso. Separar os contratos preserva a fonte de
verdade do Graph e impede que a Engine altere a narrativa ao processar eventos.

## Consequência

Consumidores que precisam da ordem narrativa consultam
`graph.narrativeTimeline`. Consumidores que precisam do percurso já realizado
consultam `engine.timeline`. Nenhuma camada de apresentação decide ou altera
qualquer uma das duas sequências.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

A Engine precisa de testes executáveis para validar regras de comportamento
independentemente de qualquer interface. O projeto ainda não possui uma
ferramenta de testes configurada.

## Decisão

Os testes unitários da Engine utilizarão o executor nativo `node:test`. O
TypeScript de produção será compilado temporariamente para `.test-dist` antes
da execução, sem adicionar dependências externas.

## Justificação

O executor já está disponível no ambiente Node utilizado pelo projeto e cobre
o isolamento necessário para as regras da Engine. A compilação temporária
testa o código que será efetivamente executado sem introduzir uma biblioteca
de testes na arquitetura.

## Consequência

O comando `npm test` passa a compilar e executar os testes unitários. O
diretório `.test-dist` é um artefacto descartável e não pertence ao repositório.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

A decisão existente define que o evento `focus` seleciona um `Node`, mas o
contrato `EngineEvent` ainda não transportava a identidade do Node nem definia
como a Engine deveria tratar um pedido inválido.

## Decisão

O evento `focus` passa a ser representado por `{ type: "focus", nodeId }`.

A `TangleEngine` resolve o `nodeId` exclusivamente no `Graph`. Apenas Nodes
existentes e cujo `functionalState` não seja `locked` podem receber foco. Um
pedido para um Node inexistente ou bloqueado não altera o foco atual.

## Justificação

O identificador mantém a interface livre de referências diretas ao domínio e
preserva o `Graph` como fonte de verdade para o conhecimento. Ignorar pedidos
inválidos torna a Engine previsível sem introduzir estados ou efeitos visuais
na camada de comportamento.

## Consequência

A Engine expõe o Node focado como estado de leitura. A Presentation poderá
reagir a esse estado sem alterar o Graph. Os restantes eventos mantêm o
contrato atual até que a respetiva responsabilidade seja documentada.

---------------------------------------------------------------------
# Data: 2026-07-13

## Contexto

Os estados globais, os estados dos Nodes e os atributos de `Connection`
existiam como listas documentais ou valores `string`, sem um contrato único e
verificável pelo TypeScript. A especificação exige que uma Connection expresse
direção, intensidade, prioridade e significado.

## Decisão

Fica definida, provisoriamente, a seguinte taxonomia:

- `GlobalState`: `initialization`, `introduction`, `exploration`, `focus`,
  `reflection` e `conclusion`;
- `FunctionalState`: `locked`, `unlocked`, `active`, `inactive` e `completed`;
- `VisualState`: `visible`, `hidden`, `highlighted`, `selected`, `focused` e
  `fading`;
- `ConnectionDirection`: `directed` ou `bidirectional`;
- `ConnectionIntensity` e `ConnectionPriority`: números normalizados entre
  `0` e `1`;
- `ConnectionMeaning`: descrição textual obrigatória da influência.

`TimelineStage` reutiliza `GlobalState`. Uma Connection bidirecional continua
a declarar `sourceNodeId` e `targetNodeId`; ambos identificam os extremos da
mesma relação, sem inverter ou duplicar a Connection.

## Justificação

Os tipos fechados protegem as invariantes do domínio sem colocar regras de
apresentação na Engine. A escala normalizada permite que futuras camadas de
apresentação interpretem intensidade e prioridade de forma consistente, sem
impor uma tecnologia visual.

## Consequência

Nodes e Connections deixam de aceitar valores arbitrários para estes campos.
A validação de limites numéricos em dados externos será introduzida quando
existir uma camada de carregamento de conteúdo; nesta fase, o contrato é
documental e de tipo.

---------------------------------------------------------------------

# Data: 2026-08-03

## Contexto

Com os conteúdos expandidos, o painel de navegação orgânica ocupava a mesma
zona inferior usada pelos Nodes de Bom Ordenado. Como o painel era composto
acima da rede, os Nodes ficavam visualmente encobertos e não recebiam o clique.

## Decisão

No nível de conteúdos, a rede é apresentada acima dos controlos auxiliares. O
SVG deixa de capturar eventos no seu espaço vazio e devolve explicitamente a
interação apenas ao núcleo, aos hubs e aos Nodes. Assim, um Node revelado tem
prioridade sobre a navegação quando ambos ocupam a mesma área.

## Justificação

Os Nodes são a superfície primária de exploração do conhecimento; a navegação
orgânica é um atalho complementar. A prioridade de interação deve refletir essa
hierarquia sem alterar o Graph, a Engine ou a semântica da Presentation.

## Consequência

Os conteúdos de todos os Clusters continuam clicáveis quando a rede está
expandida. Os controlos auxiliares mantêm-se utilizáveis nas áreas não
ocupadas por elementos interativos da rede.

---------------------------------------------------------------------

# Data: 2026-08-03

## Contexto

O TANGLE precisa de avaliar a compreensão de cada conteúdo e desbloquear um
certificado pedagógico após a conclusão. Esta capacidade não pode misturar
perguntas, resultados ou regras de aprovação com Graph, Engine ou componentes
visuais existentes.

## Decisão

É criado o módulo `assessment`, independente da interface, com contratos de
quiz, cálculo de nota e `AssessmentSession`. A sessão guarda as tentativas por
Node, preserva a melhor nota e determina a aprovação com a nota mínima de 5
valores. Nesta fase não existe banco de perguntas, persistência ou interface.

## Justificação

Isolar as regras permite testar a avaliação sem renderizar a experiência e
mantém a Engine responsável apenas pelo comportamento do Graph. A UI futura
consumirá resultados já calculados, sem conhecer respostas corretas nem regras
de certificação.

## Consequência

Os quizzes podem ser associados aos IDs estáveis dos Nodes numa etapa seguinte.
Repetições livres não removem uma aprovação já obtida e o certificado poderá
ser desbloqueado quando todos os Nodes obrigatórios estiverem aprovados.

---------------------------------------------------------------------

# Data: 2026-08-05

## Contexto

Cada conteúdo do Graph precisa de uma avaliação própria, mas criar perguntas
nos componentes ou deixar Nodes sem quiz impediria uma certificação completa e
auditável.

## Decisão

O banco inicial é declarado em `src/assessment/tangleQuizzes.ts` e associa três
perguntas de escolha múltipla a cada ID de Node. Um teste compara os IDs do
banco com os IDs do Graph, valida cada quiz e exige exatamente três perguntas.

## Justificação

Manter as perguntas como dados separados preserva o conteúdo e permite à UI
futura reutilizar os mesmos quizzes. A cobertura bidirecional transforma a
regra pedagógica numa garantia automatizada.

## Consequência

Os 24 conteúdos atuais possuem 72 perguntas. Qualquer Node novo exigirá um quiz
correspondente antes de poder integrar a avaliação e o certificado.

---------------------------------------------------------------------

# Data: 2026-08-09

## Contexto

O banco de perguntas e as regras de avaliação existem, mas ainda não estavam
acessíveis durante a leitura dos conteúdos.

## Decisão

O `ContentPanel` oferece uma ação explícita para iniciar o teste do Node em
foco. O `QuizPanel` apresenta as perguntas, só permite submeter quando todas
forem respondidas e mostra nota, correção, explicações e repetição no mesmo
painel. A sessão de avaliação permanece no componente Experience.

## Justificação

Manter leitura e avaliação no mesmo contexto preserva a experiência contínua
do TANGLE. A UI usa a `AssessmentSession` para calcular resultados, sem
duplicar regras de nota ou respostas corretas.

## Consequência

O participante pode realizar e repetir o teste de qualquer conteúdo durante a
sessão atual. Persistência entre sessões, progresso global e certificado
continuam deliberadamente fora desta etapa.

---------------------------------------------------------------------

# Data: 2026-08-09

## Contexto

Os resultados da avaliação desapareciam quando a página era fechada, impedindo
uma formação composta por vários conteúdos de ser concluída ao longo do tempo.

## Decisão

A `AssessmentSession` passa a registar conteúdos lidos e a expor um snapshot
versionado. A Infrastructure guarda esse snapshot no `localStorage` do browser
e restaura-o no início da experiência. Dados ausentes, inválidos ou corrompidos
são ignorados sem interromper a aplicação.

## Justificação

O armazenamento local preserva a proposta de certificado pedagógico sem login
ou backend. O formato versionado mantém a persistência isolada e permite
evoluções futuras sem alterar Graph, Engine ou dados dos quizzes.

## Consequência

Conteúdos concluídos, tentativas e melhores notas sobrevivem entre sessões no
mesmo dispositivo e browser. Limpar os dados do browser reinicia o progresso;
sincronização entre dispositivos continua fora do âmbito.

---------------------------------------------------------------------

# Data: 2026-08-09

## Contexto

Com os quizzes e o progresso persistente disponíveis, faltava converter a
conclusão pedagógica num resultado claro para o participante.

## Decisão

O certificado é desbloqueado apenas quando todos os Nodes com quiz estão
aprovados. A interface apresenta essa progressão no cabeçalho e abre um painel
para recolher o nome do participante. O PDF é gerado localmente no browser com
`jspdf` e contém nome, data, número de quizzes e média das melhores notas.

## Justificação

Este fluxo cumpre o objetivo pedagógico sem introduzir autenticação, backend ou
uma credencial verificável. A regra de elegibilidade permanece no domínio de
avaliação, enquanto a UI apenas recolhe o nome e inicia o download.

## Consequência

O certificado é pessoal para fins pedagógicos, mas não pode ser validado por
terceiros. O participante pode voltar a descarregá-lo no mesmo browser desde
que o progresso local seja mantido.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

Uma revisão do banco de avaliação mostrou que 66 das 72 respostas corretas
ocupavam a primeira posição e que as opções eram sempre apresentadas pela mesma
ordem. Bastava escolher sempre a primeira opção para obter o certificado.

## Decisão

O módulo de avaliação expõe `shuffleQuizOptions`, uma função pura que devolve
uma cópia do quiz com as opções de cada pergunta reordenadas. Os
identificadores das opções não mudam. O `QuizPanel` aplica uma nova ordem
aleatória a cada tentativa, incluindo as repetições.

## Justificação

A ordem de apresentação não é conhecimento: o banco continua a definir as
opções e a resposta correta por identificador. Baralhar apenas na apresentação
mantém válidas as tentativas já guardadas e o cálculo da nota.

## Consequência

A posição da resposta correta deixa de ser um atalho. Um teste garante que,
após baralhar, nenhuma posição concentra uma parte desproporcionada das
respostas corretas.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

No percurso guiado, o botão Próximo avançava pela ordem da lista de Nodes e
não pela Journey. A Engine recusava o foco sem aviso e o painel ficava preso
no mesmo conteúdo. O cabeçalho mostrava ainda o identificador técnico da etapa
global (`initialization`), que nunca muda durante a experiência.

## Decisão

- Numa Journey linear, Próximo abre o Node atual da Journey indicado pela
  Engine; quando a Journey termina, o painel fecha.
- Quando a Engine recusa um foco, a rede mantém o seu estado e a orientação
  indica qual é o próximo conceito do percurso guiado.
- O cabeçalho apresenta a etapa da navegação orgânica em português (Visão
  geral, Um tema, Relações, Aprofundar).

## Justificação

A Engine continua a ser a única fonte da progressão. A interface passa a
consultar o resultado da intenção em vez de assumir que foi aceite.

## Consequência

O percurso guiado pode ser concluído do início ao fim e o participante recebe
uma explicação quando tenta sair da sequência.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

O texto fixo do certificado PDF foi escrito sem acentos por precaução. As
fontes base do jsPDF usam a codificação Windows-1252, que suporta os acentos
portugueses, mas não letras como "Ł" ou "ő".

## Decisão

O texto fixo do certificado volta a ter acentos. O nome do participante é
convertido para caracteres suportados: letras fora da codificação perdem o
diacrítico (por exemplo, "Ł" passa a "L") em vez de saírem corrompidas.

## Consequência

Nomes portugueses aparecem exatamente como escritos. Nomes com letras fora da
codificação aparecem numa forma legível aproximada. Uma fonte TTF incorporada
pode substituir esta aproximação no futuro.

---------------------------------------------------------------------

# Data: 2026-11-28

## Decisão

A identidade visual passa a usar os novos logotipos de David Morato:
`docs/assets/logo_david.png` (logotipo horizontal do cabeçalho) e
`docs/assets/icone_dm.png` (monograma DM). O monograma também é o ícone da
aplicação, através das convenções do Next: `app/favicon.ico` e
`app/apple-icon.png` (180 × 180).

## Consequência

Os ícones são gerados pelo Next e respeitam o basePath do GitHub Pages. O
cabeçalho mantém o mesmo componente e as mesmas dimensões.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

O Graph tinha seis Connections, que tocavam apenas 7 dos 24 Nodes. Dezassete
conteúdos, incluindo Interligações, apareciam isolados, contra a Regra 3 do
PROJECT.md. Faltava a relação Boa Empresa ↔ Bom Negócio listada no §8, o ciclo
do §16 não estava representado e o significado das Connections nunca chegava
ao participante.

## Decisão

- O Graph passa a ter 23 Connections. Todos os Nodes têm pelo menos uma, e o
  ciclo do §16 é representado com Nodes existentes: Características da
  empresa → Bom Funcionário → Equilíbrio do ordenado ↔ Benefícios do
  funcionário → Características do negócio → Impacto da empresa →
  Características da empresa.
- A Engine rejeita, ao ser criada, Connections duplicadas, que liguem um Node
  a si próprio ou a Nodes inexistentes, ou com intensidade ou prioridade fora
  de 0 a 1.
- A Presentation expõe `createClusterLinks`, que junta as Connections numa
  ligação visual por par de pilares, e `createFocusRelations`, que descreve
  cada Connection do ponto de vista do Node em foco.
- A rede desenha uma linha por par de pilares, curvada para fora do núcleo.
  Com um Node em foco, essas linhas recuam e surgem linhas diretas entre o Node
  e os Nodes relacionados. As Connections de Interligações partem do núcleo
  TANGLE.
- O painel de conteúdo apresenta a secção Ligações, com o tipo de influência,
  o conceito relacionado e o significado. Selecionar uma ligação abre esse
  conceito.

## Justificação

As relações são o elemento mais importante do projeto (§8). Tornar o seu
significado visível e navegável concretiza "Tudo está ligado" sem criar
páginas nem alterar a Engine.

## Consequência

Os testes garantem que nenhum Node fica isolado e que os sete pares de pilares
do PROJECT.md continuam ligados.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

Mesmo com as opções baralhadas, as respostas erradas dos quizzes eram muitas
vezes absurdas e várias perguntas avaliavam apenas memorização. O conteúdo
Características de Bom Funcionário tinha apenas quatro tópicos.

## Decisão

- As 72 perguntas são reescritas com alternativas plausíveis e, sempre que
  possível, com pequenos cenários que exigem aplicar o conteúdo, como pede
  ASSESSMENT_RULES.md. Os identificadores das perguntas e das opções mantêm o
  mesmo formato.
- Características de Bom Funcionário passa a ter um texto completo, no estilo
  dos restantes conteúdos: competência técnica, proatividade, trabalho em
  equipa, responsabilidade e compromisso, ética profissional, vontade de
  aprender e uma reflexão final.

## Consequência

Os quizzes passam a avaliar compreensão. As tentativas e aprovações já
guardadas no browser mantêm-se válidas, porque o progresso é registado por
Node e por resultado.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

Foi pedido um novo ramo em Bom Funcionário sobre eficácia real vs eficácia
imaginária, para fundamentar uma cultura de meritocracia. O conteúdo precisa
de comparar visualmente, numa linha temporal, o dia de dois colaboradores.

## Decisão

- É criado o Node `bom-funcionario.eficacia` (Eficácia), com o conteúdo em
  `docs/content/bom-funcionario/eficacia.md`, três Connections (Equilíbrio do
  ordenado, Aplicação das boas práticas e Características das boas pessoas) e
  um quiz de três perguntas.
- As linhas temporais passam a ser um tipo de conteúdo: um bloco Markdown
  `tangle-timeline` com dados em JSON. O módulo Content valida o bloco e
  resolve cada segmento em minutos (`parseTimeline`). A UI apenas desenha o
  resultado (`ContentTimeline`), seguindo a decisão do Content Renderer.
- O raio dos Nodes de Bom Funcionário aumenta de 88 para 106 para manter o
  espaçamento mínimo com quatro conteúdos.

## Justificação

Os dados do cenário pertencem ao conteúdo e não aos componentes. Um teste
garante que os tempos da linha temporal coincidem com a tabela escrita no
mesmo Markdown, e outros conteúdos podem reutilizar o mesmo bloco.

## Consequência

O certificado passa a exigir 25 quizzes aprovados. Os participantes que já
tinham os 24 anteriores aprovados precisam de concluir o novo quiz.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

A rede ocupava todo o ecrã e os painéis da interface ficavam por cima dela.
Uma medição automática encontrou 34 casos de Nodes tapados pela legenda, pela
navegação orgânica, pelo cartão de Interligações ou pelo cabeçalho, em quase
todos os tamanhos de ecrã. No telemóvel, o núcleo TANGLE tinha cerca de 70 px
e a interface ocupava quase todo o espaço. O painel de conteúdo escondia ainda
todos os títulos de nível 1 do Markdown, e não apenas o que repete o nome do
conceito.

## Decisão

- A rede passa a viver num palco: a área livre entre os painéis. Com um
  conteúdo aberto, o palco recua para a esquerda do painel, mantendo a rede
  completa visível (Regra 2).
- A Presentation expõe uma câmara (`createCameraFrame`, `fitFrameToAspect`):
  em ecrãs grandes enquadra sempre a rede completa; em ecrãs pequenos enquadra
  os pilares e, com um pilar aberto, esse pilar e o núcleo. O renderer adapta
  o enquadramento à proporção do palco e anima a transição, respeitando o
  controlo de movimento.
- No telemóvel, a legenda passa a uma fila horizontal de pilares, a navegação
  orgânica a uma linha de quatro etapas e o cartão de Interligações é
  substituído pela entrada Interligações dessa fila. A rede é recortada ao
  palco, para nunca ficar por cima dos painéis.
- O leque de Bom Funcionário abre mais, para que nenhum rótulo cubra outro
  Node do mesmo pilar.
- O título do painel é o único h2. O primeiro h1 do Markdown continua oculto;
  os restantes títulos descem um nível e passam a ser apresentados.

## Justificação

Os painéis nunca devem competir com a rede. A câmara é uma decisão visual: não
altera o foco, a Journey nem o Graph.

## Consequência

Testes no browser abrem todos os pilares em ecrã de portátil e de telemóvel e
falham se algum Node ficar tapado ou fora do palco. Um teste unitário impede
rótulos sobre Nodes do mesmo pilar.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

A Fase 4 do plano de melhoria trata da qualidade técnica: dependências com
vulnerabilidades conhecidas, ausência de lint, um componente de interface com
375 linhas e a biblioteca de PDF carregada em todas as visitas.

## Decisão

- As dependências são atualizadas dentro das versões principais atuais. Os
  saltos de versão principal (ESLint 10, TypeScript 7) ficam para uma decisão
  própria.
- O ESLint usa a configuração oficial do Next (core-web-vitals e TypeScript) e
  passa a ser executado pelo workflow antes de publicar.
- A UI organiza-se em hooks: `useTangleNavigation` detém a Engine e a
  navegação visual; `useAssessmentProgress` expõe o progresso do browser como
  store externo (`useSyncExternalStore`), com uma sessão vazia no servidor e
  na hidratação; `useMediaQuery` lê preferências do sistema.
- O jsPDF é importado dinamicamente ao emitir o certificado.
- Texto decorativo animado (TANGLE, Emaranhado, Teia) fica fora do botão do
  núcleo, para não alterar o seu texto visível para tecnologias de apoio.

## Consequência

O comportamento da experiência não muda. A primeira visita fica mais leve, o
workflow falha perante erros de lint e os testes no browser cobrem a emissão
real do certificado.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

O repositório é público e o package.json declarava a licença ISC, uma
licença de código aberto permissiva que autoriza a cópia e a reutilização.
Isso contrariava a intenção do autor de manter todos os direitos reservados.

## Decisão

- O repositório passa a ter um ficheiro LICENSE com todos os direitos
  reservados, que abrange código, estrutura, design, animações, conteúdos
  pedagógicos, quizzes, documentação e imagens, e exclui as bibliotecas de
  terceiros, que mantêm as suas licenças.
- O package.json aponta para esse ficheiro (`SEE LICENSE IN LICENSE`).
- `authorship.json` é a fonte única do autor, do ano, do identificador de
  autoria (DM-TANGLE-2026-E2DE1B47) e do texto do aviso.
- O site publicado inclui o aviso como comentário HTML em cada página, como
  comentário no topo de cada ficheiro JavaScript e CSS (escrito por
  `scripts/stamp-authorship.mjs` depois do build, porque o minificador remove
  comentários) e como metadados `author`, `copyright` e `authorship-id`.
- Cada ficheiro de código começa com uma linha de autoria; um teste garante
  que nenhum ficheiro novo fica sem ela.

## Consequência

Os avisos tornam a autoria e as condições explícitas, mas não impedem
tecnicamente a cópia: o código de uma aplicação web é sempre visível no
browser. A proteção é jurídica, não técnica.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

Vários conceitos tinham o mesmo nome em pilares diferentes (cinco
"Definição", cinco "Características", dois "Impacto"). Os nomes descreviam o
tipo de texto, não a ideia, e não convidavam à exploração.

## Decisão

- Cada Node passa a ter um nome curto e expressivo (`name`) e uma
  pergunta-gancho (`description`), aprovados pelo autor. Os identificadores,
  os ficheiros Markdown, as Connections, os quizzes e o progresso guardado não
  mudam.
- O painel mostra "Pilar · Nome" por cima e a pergunta como título; a lista
  de Ligações mostra o nome e o pilar de cada conceito relacionado.
- Os ajustes de leque por pilar passam a estar numa tabela (`fanOverrides`).
  Boa Empresa, Bom Negócio, Bom Ordenado e Boas Pessoas são reajustados para
  os nomes mais longos.
- No pilar que abre para cima (Boas Pessoas), os rótulos ficam por cima dos
  Nodes, do lado de fora do pilar.
- Os testes de layout passam a impedir rótulos sobre o centro do pilar, sobre
  Nodes de qualquer pilar e sobre outros rótulos.

## Consequência

Os nomes podem voltar a mudar sem afetar a mecânica. Um nome mais longo pode
exigir um novo ajuste do leque do seu pilar, que os testes assinalam.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

A revisão editorial dos conteúdos avança pilar a pilar, com aprovação do
autor. Cada texto segue a estrutura gancho, ideia central, exemplo e "Para
refletir", em português de Portugal. As comparações em tabela de duas colunas
ficavam cortadas no telemóvel por uma largura mínima comum a todas as tabelas.

## Decisão

- Os cinco conteúdos de Boa Empresa são reescritos com essa estrutura,
  preservando os factos em que os quizzes se apoiam.
- Em "O ADN da empresa", a característica "Cultura organizacional positiva"
  deixa de descrever processos e logística, que passam a "Organização".
- Tabelas de duas colunas ajustam-se à largura do painel; só as tabelas com
  três ou mais colunas mantêm largura mínima e deslocamento horizontal.

## Consequência

Os restantes pilares seguem o mesmo processo, um de cada vez.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

O autor aprovou dois novos ramos em Boas Práticas (issue #34): a educação
contínua de todas as pessoas ligadas à empresa e a presença da empresa e das
suas pessoas no mercado.

## Decisão

- São criados os Nodes `boas-praticas.educacao-continua` ("Aprender sempre")
  e `boas-praticas.presenca-no-mercado` ("Visto e lembrado"), com
  pergunta-gancho, conteúdo Markdown na estrutura editorial do projeto e um
  quiz de três perguntas cada.
- Ligações: Aprender sempre ↔ O ADN da empresa (capacitação), Aprender sempre
  → O perfil que conta, Visto e lembrado → Sinais de saúde (reputação) e
  Sócios em sintonia → Visto e lembrado.
- Boas Práticas passa a ter cinco Nodes e um leque próprio em `fanOverrides`.

## Consequência

O certificado passa a exigir 27 quizzes aprovados.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

Num portátil com pouca altura útil (cerca de 645 px), a rede encolhia até os
nomes dos nós ficarem com 5 a 6 px. A rede partilhava o ecrã com a navegação
orgânica e o cartão de Interligações, que repetiam atalhos da legenda, e a
câmara mostrava sempre a rede completa.

## Decisão

- A navegação orgânica e o cartão de Interligações são retirados: "Visão
  geral", "Um tema" e "Relações" já existem na legenda (núcleo, pilares e
  Interligações). Os percursos guiado e livre passam para cima da legenda.
- A interface passa a usar a fonte Atkinson Hyperlegible Next, alojada com
  `@fontsource`, e os textos auxiliares deixam de usar 8 a 9 px.
- A câmara enquadra o nível atual em todos os ecrãs: os pilares na vista
  geral; o pilar aberto e o núcleo quando um pilar está aberto. O que fica
  fora do palco esbate-se nas margens.
- Os nomes dos conceitos ficam ao lado do nó, do lado de fora do pilar, com
  13 unidades (cerca de 17 px num portátil). Só os do pilar aberto e os
  ligados ao foco são mostrados. A geometria dos nomes (`getLabelBox`) é
  partilhada pelo desenho e pelos testes.

## Consequência

A rede completa continua acessível pela vista geral e pela legenda; ao abrir
um pilar, os restantes ficam em contexto à volta do núcleo. Os leques de Bom
Funcionário, Bom Ordenado e Boas Práticas são reajustados para os nomes
maiores.

---------------------------------------------------------------------

# Data: 2026-11-28

## Contexto

O núcleo alternava as palavras TANGLE, Emaranhado e Teia, letra a letra. O
autor considerou a animação pouco adequada e pediu algo como um globo 3D a
girar.

## Decisão

- O núcleo passa a mostrar um globo 3D de 48 pontos ligados aos vizinhos mais
  próximos, que gira lentamente (uma volta a cada 30 segundos). Os elementos da
  frente brilham mais do que os de trás.
- A geometria (`createGlobe`, `projectGlobe`) é pura e testada na
  Presentation; o componente `CoreGlobe` desenha o primeiro frame no servidor
  e, com movimento ativo, atualiza o SVG diretamente a cada frame, sem
  renderizar o React.
- A palavra TANGLE fica fixa e legível por baixo do globo. As palavras
  alternadas e as respetivas animações são removidas.
- Sem bibliotecas 3D: SVG simples, leve no telemóvel.

## Consequência

Com o movimento pausado ou com movimento reduzido no sistema, o globo fica
parado. O globo e a palavra são decorativos e ficam fora do botão do núcleo.
