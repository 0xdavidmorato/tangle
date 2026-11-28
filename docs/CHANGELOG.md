# Registo de alterações

Alterações importantes do TANGLE, por versão.

v0.1

- Estrutura documental criada.

v0.2

- Modelo de domínio definido.

v0.3

- Engine especificada.

v0.4

- Graph inicial ligado ao conteúdo Markdown.
- Engine com Timeline, foco, estados de sessão e Journeys.
- Contrato Presentation independente de framework.
- Testes automatizados da Fundação.

v0.5

- Loader Markdown e origem filesystem isolados em Infrastructure.
- Next.js e React restaurados como infraestrutura da experiência web.
- Primeiro renderer SVG navegável com foco, contexto relacional e conteúdo.
- Dependências deixam de ser versionadas no repositório.

v0.6

- Cobertura bidirecional garante a implantação dos 19 conteúdos Markdown.
- Clusters passam a integrar o snapshot de Presentation.
- Rede ganha filamentos estruturais, Connections curvas e malha ambiental.
- Profundidade reage organicamente ao ponteiro sem alterar a Engine.

v0.7

- Layout radial testável projeta os Nodes para fora dos pilares.
- Todos os Nodes recebem iconografia SVG.
- Núcleo ganha batimento duplo e ondas de propagação.
- Partículas de energia percorrem filamentos e Connections.

v0.8

- Fluxos luminosos deixam de depender de SVG SMIL e passam para CSS contínuo.
- Cada Cluster ganha halo respiratório.
- Quarenta e oito micro-nós aumentam a densidade neural da composição.

v0.9

- Coordenadas canónicas eliminam hydration mismatch no SVG.
- Movimento passa a ter controlo explícito no cabeçalho.
- Trilhos luminosos ganham maior contraste, comprimento e brilho.
- Rede ocupa mais espaço e o texto introdutório perde peso visual.

v0.10

- Exportação estática do Next configurada.
- Base path /tangle aplicado no ambiente GitHub Actions.
- Workflow automatizado publica o TANGLE no GitHub Pages.

v0.11

- Hubs de Cluster deixam de ocupar o mesmo espaço dos Nodes de conteúdo.
- Leques radiais adaptam-se à quantidade de Nodes.
- Distância mínima e limites visuais passam a ser testados.
- ViewBox ganha margem para manter toda a rede visível.

v0.12

- Navegação orgânica passa a orientar a exploração por visão geral, tema,
  relações e aprofundamento.
- O núcleo alterna visualmente entre TANGLE, Emaranhado e Teia sem alterar a
  semântica do Graph.
- Boa Empresa recebe o conteúdo Parcerias, mapeado como Node no Graph.
- Quando os conteúdos estão expandidos, os Nodes têm prioridade de interação
  sobre os controlos auxiliares da interface.

v0.13

- Fundação de avaliação introduz contratos de quiz, cálculo de nota e sessão
  de progresso independente da interface.
- Testes cobrem nota, respostas corretas, aprovação, repetição e elegibilidade
  para certificado pedagógico.

v0.14

- Banco de perguntas associa três questões a cada conteúdo do Graph.
- Cobertura automática impede que um Node de conteúdo fique sem quiz.

v0.15

- Painel de conteúdo passa a disponibilizar testes de conhecimento por Node.
- Participantes podem submeter respostas, rever correções e repetir cada quiz
  durante a sessão atual.

v0.16

- Leituras concluídas e resultados de avaliação passam a persistir localmente.
- Dados locais inválidos são ignorados sem comprometer a experiência.

v0.17

- Certificado pedagógico é desbloqueado após aprovação de todos os quizzes.
- Participantes podem gerar e descarregar localmente o certificado em PDF.

v0.18

- Next.js e PostCSS são atualizados para versões sem vulnerabilidades conhecidas
  nas dependências de produção.

v0.19

- PROJECT.md passa a documentar o estado atual da plataforma, incluindo os
  24 conteúdos, avaliação, persistência local, certificado e roadmap de
  refinamento.

v0.20

- O painel de conteúdo passa a identificar o conceito com título contextual,
  evitando a repetição do título curto do Node e do Markdown.

v0.21

- Painéis de conteúdo e certificado passam a gerir foco, Escape e navegação
  por Tab como diálogos acessíveis.
- A experiência respeita a preferência do sistema para reduzir movimento.

v0.22

- A rede passa a indicar conteúdos lidos e quizzes aprovados, com progresso
  agregado por pilar e em Interligações.
- Leituras sem tentativa de quiz passam a ser preservadas corretamente no
  estado de avaliação.

v0.23

- Participantes podem reiniciar, após confirmação, apenas o progresso local de
  leituras e quizzes guardado no browser.

v0.24

- O controlo de reinício de progresso passa a receber interação no cabeçalho.
- Pausar movimento deixa de interromper a abertura e a leitura dos conteúdos.

v0.25

- Tabelas Markdown passam a ter suporte completo e apresentação responsiva no
  painel de conteúdo.

v0.26

- Suite end-to-end com Playwright valida teclado, foco, movimento pausado,
  reinício de progresso, tabela Markdown e layout móvel.
- Auditoria Axe impede violações graves ou críticas de acessibilidade na tela
  principal.
- O workflow de publicação executa testes unitários, tipagem e validação no
  browser antes de gerar o GitHub Pages.

v0.27

- Em ecrãs pequenos, a rede adapta-se à largura disponível para manter todos
  os nós visíveis, incluindo os que se encontram do lado direito.
- A suite de browser passa a impedir regressões de nós fora da área visível no
  telemóvel.

v0.28

- As opções dos quizzes são baralhadas em cada tentativa; a posição da resposta
  correta deixa de ser previsível.
- O botão Próximo do percurso guiado segue a Journey e a interface explica
  quando um conceito ainda não está disponível no percurso.
- O cabeçalho mostra a etapa da navegação em português.
- O certificado PDF volta a apresentar acentos e protege nomes com letras fora
  da codificação suportada.
- Cabeçalho, favicon e ícone de ecrã inicial passam a usar os novos logotipos
  David Morato.

v0.29

- O Graph passa a ter 23 Connections: todos os conteúdos estão ligados, a
  relação Boa Empresa ↔ Bom Negócio é incluída e o ciclo do §16 do PROJECT.md
  fica representado.
- A Engine valida as Connections ao arrancar.
- A rede junta as ligações por par de pilares e liga o conceito em foco aos
  conceitos relacionados.
- O painel de conteúdo apresenta as ligações do conceito, com o respetivo
  significado, e permite navegar por elas.
- As 72 perguntas dos quizzes são reescritas com alternativas plausíveis e
  perguntas de aplicação.
- Características de Bom Funcionário recebe um texto completo.

v0.30

- Bom Funcionário ganha o conteúdo Eficácia: eficácia real vs eficácia
  imaginária, meritocracia e o caso de dois colaboradores com a mesma função.
- Conteúdos podem incluir linhas temporais (`tangle-timeline`), desenhadas no
  painel com legenda, resumo de tempos e cronologia acessível.
- O certificado passa a exigir 25 quizzes aprovados.

v0.31

- A rede passa a ocupar o espaço livre entre os painéis: nenhum painel tapa
  os nós, em computador ou telemóvel.
- No telemóvel, a câmara aproxima-se do pilar aberto, os pilares surgem numa
  fila horizontal e a navegação orgânica ocupa uma linha.
- O cabeçalho móvel fica compacto e não sobrepõe o logotipo.
- Os títulos do Markdown que estavam ocultos voltam a aparecer e o painel
  passa a ter uma hierarquia de títulos correta.
- O leque de Bom Funcionário abre mais, sem rótulos sobre outros nós.

v0.31.1

- A rede indica o estado da câmara (`data-camera`: `moving` ou `settled`) e os
  testes de enquadramento esperam que a câmara pare antes de medir. Corrige a
  falha da publicação da v0.31 em servidores mais lentos.

v0.32

- Dependências atualizadas (Next 16.4, React 19.3) e 0 vulnerabilidades
  conhecidas.
- ESLint configurado e executado antes de cada publicação.
- O código do certificado PDF é carregado apenas ao emiti-lo: a primeira
  visita descarrega cerca de 35% menos JavaScript.
- A interface é organizada em hooks e componentes menores, sem mudanças de
  comportamento.
- Nomes acessíveis do núcleo, dos pilares e de Interligações incluem o texto
  visível; tabelas com deslocamento horizontal recebem foco pelo teclado.
- Testes no browser cobrem a emissão do certificado e a acessibilidade com
  um conteúdo aberto.
- Documentação de rascunho removida ou arrumada.
- O projeto passa a ter licença de todos os direitos reservados (LICENSE) e
  deixa de declarar a licença ISC.
- O site publicado inclui o aviso de direitos de autor e o identificador de
  autoria no código-fonte das páginas, dos scripts e dos estilos.

v0.33

- Os 25 conceitos recebem nomes expressivos na rede (por exemplo "Lucro com
  propósito") e uma pergunta-gancho como título do painel.
- O painel mostra o pilar e o nome do conceito por cima da pergunta.
- Rótulos da rede reorganizados: nenhum rótulo toca outro rótulo, outro nó
  ou o centro do pilar.

v0.34

- Revisão editorial do pilar Boa Empresa: cada conteúdo abre com um cenário,
  desenvolve a ideia central, dá um exemplo e termina com "Para refletir".
- "O ADN da empresa" separa Organização de Cultura organizacional positiva.
- Tabelas de comparação com duas colunas ajustam-se à largura do telemóvel.

v0.35

- Revisão editorial do pilar Bom Negócio: cenários de abertura em todos os
  conteúdos, "Para refletir" distintos, tabela-resumo das seis perguntas de
  viabilidade, exemplo ITED com decisões concretas e "Empresa A vs B"
  reorganizado à volta de uma única comparação.

v0.36

- Revisão editorial dos pilares Bom Funcionário e Bom Ordenado.
- "Zelo e atitude" e "Mais do que salário" passam de textos de cerca de cem
  palavras a conteúdos completos.
- "Valor para a empresa" e "Quanto vale o trabalho?" deixam de mostrar uma
  lista solta antes do texto.
- "Justo e sustentável" reorganiza "Pergunta", "Resposta" e "Reflexão" numa
  única estrutura, com uma tabela das formas de valorização.

v0.37

- Revisão editorial dos pilares Boas Práticas, Boas Pessoas e Interligações;
  todos os conteúdos passam a abrir com um cenário e a terminar com "Para
  refletir". A revisão editorial dos 25 conteúdos fica concluída.
- Boas Pessoas ganha exemplos concretos do dia a dia de uma empresa.

v0.38

- Boas Práticas ganha dois conteúdos: "Aprender sempre" (educação contínua
  para colaboradores, líderes, sócios, investidores e parceiros) e "Visto e
  lembrado" (presença no mercado, vestuário com identidade e conteúdos que
  ajudam o setor), com ligações e quizzes.
- O certificado passa a exigir 27 quizzes aprovados.

v0.39

- Legibilidade: fonte Atkinson Hyperlegible Next, nomes dos conceitos maiores
  e ao lado de cada nó, e textos da interface com 10 a 13 px.
- A câmara aproxima-se do pilar aberto também no computador.
- A navegação orgânica e o cartão de Interligações saem: a legenda já oferece
  os mesmos atalhos e a rede ganha espaço.

v0.40

- O núcleo passa a ser um globo 3D de pontos ligados que gira lentamente, com
  a palavra TANGLE fixa por baixo; saem as palavras alternadas Emaranhado e
  Teia.

v0.40.1

- "O perfil que conta" ganha o cenário de abertura que lhe faltava; todos os
  conteúdos seguem agora a mesma estrutura editorial.
