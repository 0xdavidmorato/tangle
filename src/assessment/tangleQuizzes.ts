// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import type { NodeQuiz } from "./Quiz";

interface QuestionSeed {
  readonly prompt: string;
  readonly options: readonly string[];
  readonly correct: number;
  readonly explanation: string;
}

function quiz(nodeId: string, seeds: readonly QuestionSeed[]): NodeQuiz {
  return {
    nodeId,
    questions: seeds.map((seed, questionIndex) => ({
      id: `${nodeId}.${questionIndex + 1}`,
      prompt: seed.prompt,
      options: seed.options.map((label, optionIndex) => ({
        id: `option-${optionIndex + 1}`,
        label,
      })),
      correctOptionId: `option-${seed.correct + 1}`,
      explanation: seed.explanation,
    })),
  };
}

const seedsByNodeId: Readonly<Record<string, readonly QuestionSeed[]>> = {
  "boa-empresa.visao-geral": [
    { prompt: "Uma empresa oferece ótimos benefícios, mas não gera lucro suficiente. O que tende a acontecer?", options: ["Dificilmente conseguirá manter-se no longo prazo", "Os benefícios compensam a falta de lucro", "Os colaboradores satisfeitos garantem a continuidade", "O lucro só é relevante para os sócios"], correct: 0, explanation: "Sem lucro suficiente, a empresa não consegue manter as operações nem investir em pessoas, equipamentos e crescimento." },
    { prompt: "Qual é a visão equilibrada de uma boa empresa?", options: ["Maximizar o lucro e, depois, pensar nas pessoas", "Equilibrar resultados financeiros, bem-estar das pessoas e valor para a sociedade", "Dar prioridade ao bem-estar, mesmo sem resultados", "Crescer o mais depressa possível para ganhar escala"], correct: 1, explanation: "Uma boa empresa procura equilíbrio entre resultados financeiros, bem-estar das pessoas e criação de valor para a sociedade." },
    { prompt: "Qual destes é um objetivo básico de uma boa empresa?", options: ["Maximizar o lucro a qualquer custo", "Crescer o mais depressa possível", "Satisfação dos clientes", "Reduzir ao mínimo o número de colaboradores"], correct: 2, explanation: "A satisfação dos clientes está entre os objetivos básicos, a par do lucro, da satisfação dos colaboradores e de boas condições de trabalho." },
  ],
  "boa-empresa.caracteristicas": [
    { prompt: "O que caracteriza uma gestão eficiente?", options: ["Controlar cada tarefa ao pormenor", "Decidir depressa, mesmo sem informação", "Delegar tudo e evitar envolver-se", "Tomar decisões responsáveis e dar o exemplo"], correct: 3, explanation: "Uma gestão eficiente decide de forma informada e responsável e lidera pelo exemplo." },
    { prompt: "Uma empresa paga bem, mas tem um ambiente de desconfiança entre equipas. Que característica de uma boa empresa lhe falta?", options: ["Cultura organizacional positiva", "Bons ordenados", "Qualidade dos produtos", "Responsabilidade social"], correct: 0, explanation: "Bons ordenados não bastam: uma cultura positiva cria confiança, cooperação e um bom ambiente de trabalho." },
    { prompt: "Porque é importante o equilíbrio numa empresa?", options: ["Para dividir o lucro igualmente por todos", "Para conciliar resultados com o bem-estar das pessoas", "Para evitar mudanças e manter a estabilidade", "Para reduzir o investimento em formação"], correct: 1, explanation: "O equilíbrio permite conciliar resultados com o bem-estar e o desenvolvimento das pessoas." },
  ],
  "boa-empresa.impacto": [
    { prompt: "No ciclo positivo de uma empresa bem gerida, o que acontece aos clientes quando os funcionários estão motivados?", options: ["Exigem descontos maiores", "Recebem um serviço melhor, compram novamente e recomendam a empresa", "Não notam diferença, porque só contam o preço e o produto", "Passam a depender menos da empresa"], correct: 1, explanation: "Funcionários motivados prestam melhor serviço; clientes satisfeitos voltam e recomendam a empresa, e o ciclo continua." },
    { prompt: "Que valor recebem os fornecedores de uma boa empresa?", options: ["Preços sempre mais altos", "Exclusividade obrigatória", "Parcerias sólidas e previsibilidade", "Pagamentos antecipados em todas as encomendas"], correct: 2, explanation: "Uma boa empresa oferece aos fornecedores parcerias sólidas e previsíveis, baseadas na confiança." },
    { prompt: "Para que serve o reinvestimento dos resultados no ciclo positivo?", options: ["Melhorar processos, inovação e condições de trabalho, reiniciando o ciclo", "Distribuir todo o lucro pelos sócios", "Criar reservas e evitar novas despesas", "Baixar preços para eliminar a concorrência"], correct: 0, explanation: "O reinvestimento melhora processos, inovação e condições de trabalho, o que reinicia o ciclo positivo." },
  ],
  "boa-empresa.parcerias": [
    { prompt: "Qual é a base de uma parceria estratégica entre uma empresa e um fornecedor?", options: ["O preço mais baixo possível", "Contratos detalhados que evitem conversas", "Confiança e benefício mútuo", "Exclusividade em todas as compras"], correct: 2, explanation: "Uma parceria duradoura assenta na confiança e no benefício para ambas as partes, e não apenas no preço." },
    { prompt: "Um fornecedor prevê que vai atrasar uma entrega. O que deve fazer?", options: ["Comunicar cedo e propor alternativas", "Tentar recuperar o atraso sem avisar", "Avisar só no dia da entrega", "Entregar a tempo com menos qualidade"], correct: 0, explanation: "Transparência e comunicação antecipada permitem que ambas as partes se ajustem e preservam a confiança." },
    { prompt: "Surge um problema numa parceria. Qual é a abordagem certa?", options: ["Apurar primeiro de quem é a culpa", "Resolver em conjunto e aprender com o que aconteceu", "Procurar um fornecedor alternativo de imediato", "Aplicar as penalizações previstas no contrato"], correct: 1, explanation: "Numa boa parceria, os problemas são resolvidos em conjunto e servem para melhorar a relação." },
  ],
  "boa-empresa.bons-socios": [
    { prompt: "O que é essencial que bons sócios partilhem?", options: ["O mesmo nível de investimento", "A mesma formação académica", "As mesmas funções na empresa", "Uma visão comum e os mesmos valores"], correct: 3, explanation: "Bons sócios partilham uma visão comum e respeitam os mesmos valores, mesmo que tenham perfis diferentes." },
    { prompt: "Dois sócios discordam sobre uma decisão importante. Que atitude fortalece a sociedade?", options: ["Ouvir a outra perspetiva e procurar soluções", "Deixar decidir quem investiu mais", "Adiar a decisão até que um ceda", "Decidir sozinho para ganhar tempo"], correct: 0, explanation: "Bons sócios sabem ouvir opiniões diferentes e procuram soluções em vez de culpados." },
    { prompt: "Segundo o conteúdo, o que destrói muitas sociedades?", options: ["A falta de competência técnica", "A concorrência no mercado", "A falta de confiança, o ego e as promessas não cumpridas", "O crescimento rápido da empresa"], correct: 2, explanation: "Muitas sociedades falham não por falta de competência, mas porque desaparece a confiança, a transparência e o compromisso." },
  ],
  "bom-negocio.definicao": [
    { prompt: "O que define um bom negócio?", options: ["Ter o maior lucro do setor", "Crescer mais depressa do que a concorrência", "Criar valor sustentável para todos os envolvidos", "Ter os preços mais baixos do mercado"], correct: 2, explanation: "Um bom negócio cria valor de forma sustentável para clientes, colaboradores, fornecedores e sócios." },
    { prompt: "Como é apresentado o lucro num bom negócio?", options: ["Como o único indicador de sucesso", "Como consequência de um negócio equilibrado", "Como algo secundário e pouco importante", "Como objetivo que justifica qualquer decisão"], correct: 1, explanation: "O lucro é essencial, mas surge como consequência do equilíbrio entre as partes envolvidas." },
    { prompt: "Um negócio lucra pagando sistematicamente tarde aos fornecedores. O que tende a acontecer?", options: ["Fica mais vulnerável, porque a relação se degrada", "Fica mais forte, porque melhora a tesouraria", "Nada, se os clientes estiverem satisfeitos", "Os fornecedores passam a dar mais prazo"], correct: 0, explanation: "Quando uma das partes é constantemente prejudicada, a confiança diminui e o negócio torna-se mais vulnerável." },
  ],
  "bom-negocio.caracteristicas": [
    { prompt: "Duas empresas têm o mesmo lucro anual. Qual representa um bom negócio?", options: ["A que o consegue cortando na qualidade", "A que o consegue investindo nas pessoas e mantendo clientes satisfeitos", "Ambas, porque o lucro é igual", "A que tem menos colaboradores"], correct: 1, explanation: "O sucesso mede-se pela capacidade de continuar a criar valor, e não apenas pelo resultado financeiro." },
    { prompt: "O que reforça a satisfação do cliente?", options: ["Preços sempre abaixo da concorrência", "Publicidade frequente", "Qualidade e cumprimento de prazos", "Uma oferta de produtos muito alargada"], correct: 2, explanation: "Qualidade, cumprimento de prazos e uma boa experiência são o que mais reforça a satisfação do cliente." },
    { prompt: "Porque é necessária capacidade de adaptação num bom negócio?", options: ["Para mudar de setor sempre que surge uma moda", "Para copiar rapidamente a concorrência", "Para reduzir custos em períodos difíceis", "Para responder às mudanças do mercado e dos clientes"], correct: 3, explanation: "Os mercados evoluem; negócios que se adaptam conseguem continuar a responder às necessidades dos clientes." },
  ],
  "bom-negocio.viabilidade": [
    { prompt: "Antes de investir num negócio, que pergunta ajuda a avaliar a procura?", options: ["Quem são os clientes e que necessidade têm?", "Qual será o nome da empresa?", "Quanto vai custar o espaço?", "Quantos concorrentes conheço pessoalmente?"], correct: 0, explanation: "Avaliar a procura começa por perceber quem são os clientes e se precisam realmente do produto ou serviço." },
    { prompt: "Porque são importantes boas margens?", options: ["Permitem baixar preços sem limite", "Garantem que o negócio não precisa de clientes novos", "Permitem investir e enfrentar custos e imprevistos", "Dispensam o controlo de custos"], correct: 2, explanation: "Boas margens dão capacidade para investir, pagar custos e resistir a períodos difíceis." },
    { prompt: "Qual destas é uma barreira à entrada num mercado?", options: ["Uma elevada procura", "Certificação obrigatória", "Clientes satisfeitos com a oferta atual", "Um mercado em crescimento"], correct: 1, explanation: "Exigências como certificação obrigatória dificultam a entrada de novos concorrentes." },
  ],
  "bom-negocio.gestao": [
    { prompt: "Um setor atrativo garante o sucesso de um negócio?", options: ["Sim, se o mercado estiver a crescer", "Sim, desde que haja pouca concorrência", "Não, o resultado depende sobretudo da gestão", "Não, depende apenas da sorte"], correct: 2, explanation: "Um bom setor não garante um bom negócio: a gestão faz a diferença." },
    { prompt: "Duas empresas do mesmo setor têm resultados muito diferentes. Qual é a explicação mais provável?", options: ["A qualidade da gestão e das decisões", "O tamanho do setor", "A data de fundação", "A localização da sede"], correct: 0, explanation: "Com as mesmas oportunidades de mercado, a diferença está nas decisões que cada empresa toma." },
    { prompt: "O que transforma uma oportunidade de mercado em valor?", options: ["Ter poucos concorrentes", "Estar num setor regulado", "Ser o primeiro a entrar", "Pessoas, processos e decisões bem executadas"], correct: 3, explanation: "As oportunidades só criam valor quando são aproveitadas com boas pessoas, bons processos e boas decisões." },
  ],
  "bom-negocio.caso-pratico": [
    { prompt: "No caso prático, que empresa paga aos fornecedores dentro do prazo?", options: ["A Empresa B", "A Empresa A", "Ambas", "Nenhuma"], correct: 1, explanation: "A Empresa A paga aos fornecedores dentro do prazo; a Empresa B acumula dívidas." },
    { prompt: "A Empresa B usa materiais de baixa qualidade para poupar. Qual é a consequência mais provável?", options: ["Lucro estável a longo prazo", "Mais recomendações de clientes", "Reclamações frequentes e resultados instáveis", "Nenhuma, se cumprir os prazos"], correct: 2, explanation: "Poupar na qualidade gera reclamações, perda de confiança e resultados financeiros instáveis." },
    { prompt: "O que explica o lucro consistente da Empresa A?", options: ["Atuar num setor diferente", "Ter acesso a melhores oportunidades", "Cortar custos ao máximo", "Equipa qualificada, qualidade, prazos e boas relações"], correct: 3, explanation: "As duas empresas têm as mesmas oportunidades; a diferença está nas pessoas, na qualidade e nas relações." },
  ],
  "bom-funcionario.definicao": [
    { prompt: "O que implica ser um bom funcionário?", options: ["Cumprir o horário e as ordens recebidas", "Desempenhar as funções com zelo, responsabilidade e compromisso", "Ter as melhores competências técnicas da equipa", "Trabalhar mais horas do que os colegas"], correct: 1, explanation: "Ser bom funcionário é desempenhar as funções com zelo, profissionalismo, responsabilidade e compromisso." },
    { prompt: "Além da competência técnica, o que distingue um bom colaborador?", options: ["A antiguidade na empresa", "O cargo que ocupa", "A atitude e o comportamento no dia a dia", "O nível de formação académica"], correct: 2, explanation: "Um bom funcionário não se destaca apenas pelas competências técnicas, mas pela atitude e comportamento." },
    { prompt: "Para além de cumprir as suas tarefas, um bom funcionário contribui para quê?", options: ["Para o sucesso da empresa e um bom ambiente de trabalho", "Apenas para os seus objetivos individuais", "Para reduzir a necessidade de chefias", "Para aumentar a competição interna"], correct: 0, explanation: "Um bom funcionário contribui para o sucesso da empresa e para um bom ambiente de trabalho." },
  ],
  "bom-funcionario.caracteristicas": [
    { prompt: "Um colaborador percebe que cometeu um erro numa encomenda. O que mostra responsabilidade?", options: ["Assumir o erro e procurar corrigi-lo", "Esperar que ninguém repare", "Corrigir em silêncio sem avisar ninguém", "Explicar que o processo estava mal definido"], correct: 0, explanation: "Ser responsável é assumir os próprios erros e corrigi-los em vez de os esconder." },
    { prompt: "O que significa ser proativo?", options: ["Fazer tudo sozinho, sem consultar ninguém", "Antecipar problemas e propor soluções dentro das suas responsabilidades", "Aceitar todas as tarefas que aparecem", "Trabalhar mais depressa do que os colegas"], correct: 1, explanation: "Proatividade é assumir iniciativa, antecipar problemas e comunicar soluções, sem agir descoordenadamente." },
    { prompt: "De onde nasce a ética profissional, segundo o conteúdo?", options: ["Das regras escritas da empresa", "Do medo de sanções", "Dos mesmos valores que definem as boas pessoas", "Da experiência acumulada no cargo"], correct: 2, explanation: "A ética profissional nasce do respeito, da honestidade e da responsabilidade: os valores das boas pessoas." },
  ],
  "bom-funcionario.beneficios-para-empresa": [
    { prompt: "Qual destes é um benefício direto de ter bons funcionários?", options: ["Menor necessidade de formação", "Salários mais baixos", "Maior produtividade e menos erros", "Menos necessidade de clientes"], correct: 2, explanation: "Bons funcionários trabalham com mais produtividade e qualidade, reduzindo erros e desperdícios." },
    { prompt: "Como é que bons funcionários influenciam os clientes?", options: ["Aumentam a satisfação dos clientes", "Não influenciam, isso depende do marketing", "Tornam os clientes mais exigentes com o preço", "Reduzem a necessidade de atendimento"], correct: 0, explanation: "A forma como os colaboradores trabalham reflete-se na qualidade do serviço e na satisfação dos clientes." },
    { prompt: "Porque é que bons funcionários reduzem a necessidade de supervisão?", options: ["Porque evitam assumir decisões", "Porque trabalham com autonomia responsável", "Porque seguem apenas instruções escritas", "Porque as chefias deixam de ser necessárias"], correct: 1, explanation: "A autonomia responsável permite que a equipa funcione bem sem controlo constante." },
  ],
  "bom-funcionario.eficacia": [
    { prompt: "Dois colaboradores concluem as mesmas tarefas; um termina às 18:00 e o outro às 20:00 porque se dispersou durante o dia. Quem foi mais eficaz?", options: ["O que terminou dentro do horário", "O que ficou até às 20:00, porque trabalhou mais horas", "Ambos, porque o resultado foi o mesmo", "Nenhum, porque a eficácia só se mede ao fim do mês"], correct: 0, explanation: "A eficácia real mede-se pelo trabalho concluído com qualidade dentro do tempo previsto, e não pelas horas de presença." },
    { prompt: "Numa empresa com meritocracia justa, o que deve pesar mais numa promoção?", options: ["Quem passa mais horas no local de trabalho", "Quem demonstra resultados, fiabilidade e organização", "Quem tem mais apoio entre os colegas", "Quem pede a promoção com mais insistência"], correct: 1, explanation: "A promoção deve reconhecer o valor criado: metas cumpridas, qualidade, fiabilidade e boa gestão do tempo." },
    { prompt: "Um colaborador eficaz precisa todas as semanas de horas extra para cumprir o que lhe pedem. O que isso indica?", options: ["Que é pouco dedicado", "Que merece automaticamente uma promoção", "Que a carga de trabalho deve ser revista pela gestão", "Que deve deixar de fazer pausas"], correct: 2, explanation: "Quando um colaborador eficaz precisa sistematicamente de horas extra, o problema está na carga de trabalho e cabe à gestão resolvê-lo." },
  ],
  "bom-ordenado.definicao": [
    { prompt: "Um bom ordenado é simplesmente um salário alto?", options: ["Sim, quanto mais alto melhor", "Sim, desde que acima da média do setor", "Não, é uma remuneração que permite viver com dignidade e planear o futuro", "Não, depende apenas do cargo"], correct: 2, explanation: "Um bom ordenado permite viver com dignidade, satisfazer necessidades, planear o futuro e sentir o trabalho valorizado." },
    { prompt: "Porque varia de pessoa para pessoa o que é um bom ordenado?", options: ["Porque depende de fatores como custo de vida e responsabilidades familiares", "Porque cada empresa define o seu valor livremente", "Porque depende apenas da antiguidade", "Porque é igual para todos na mesma função"], correct: 0, explanation: "Custo de vida, responsabilidades familiares, experiência, localização e objetivos pessoais influenciam o que é um bom ordenado." },
    { prompt: "Que equilíbrio deve um bom ordenado proporcionar?", options: ["Entre o salário e o salário dos colegas", "Entre a remuneração e o valor que o trabalhador cria", "Entre o salário e as horas trabalhadas", "Entre o salário e o lucro dos sócios"], correct: 1, explanation: "Um bom ordenado equilibra a remuneração recebida com o valor que o trabalhador cria para a organização." },
  ],
  "bom-ordenado.importancia": [
    { prompt: "Como influencia uma remuneração justa a motivação?", options: ["Não influencia: a motivação depende só do gosto pelo trabalho", "Aumenta a motivação apenas nos primeiros meses", "Reforça o sentimento de reconhecimento e de valorização", "Só é relevante em funções de chefia"], correct: 2, explanation: "Uma remuneração justa reforça o reconhecimento e a motivação dos colaboradores." },
    { prompt: "Uma empresa paga abaixo do mercado e perde muitos colaboradores. Que efeito do ordenado está em causa?", options: ["Retenção de talento", "Setor de atividade", "Localização geográfica", "Responsabilidade social"], correct: 0, explanation: "Uma remuneração justa ajuda a reter talento; salários baixos aumentam a rotatividade e os custos de substituição." },
    { prompt: "Porque deve o ordenado ser sustentável para a empresa?", options: ["Para que os salários nunca aumentem", "Para manter a capacidade de investir e garantir a continuidade", "Para aumentar o lucro dos sócios", "Para evitar comparações entre colaboradores"], correct: 1, explanation: "Salários insustentáveis colocam em risco o investimento, a continuidade da empresa e todos os postos de trabalho." },
  ],
  "bom-ordenado.fatores": [
    { prompt: "Qual destes fatores pode justificar um ordenado mais elevado?", options: ["Experiência e competências relevantes", "A idade do colaborador", "O número de horas no escritório", "O tempo de deslocação para o trabalho"], correct: 0, explanation: "Experiência, formação e competências que criam valor estão entre os fatores que influenciam o ordenado." },
    { prompt: "Duas pessoas fazem o mesmo trabalho em regiões diferentes e recebem salários diferentes. Qual é o fator principal?", options: ["A preferência da chefia", "O custo de vida e o mercado de trabalho local", "O nome da função", "A dimensão do escritório"], correct: 1, explanation: "A localização geográfica influencia salários através do custo de vida e da oferta e procura de profissionais." },
    { prompt: "Quando há escassez de profissionais qualificados numa área, o que tende a acontecer aos salários?", options: ["Descem, porque há menos trabalho", "Mantêm-se, porque o salário é fixo por lei", "Sobem, porque as empresas competem para atrair talento", "Deixam de depender do mercado"], correct: 2, explanation: "A relação entre oferta e procura de profissionais influencia diretamente os salários." },
  ],
  "bom-ordenado.equilibrio": [
    { prompt: "O que caracteriza o equilíbrio salarial?", options: ["Pagar o salário mais alto do setor", "Pagar o mínimo que o mercado aceita", "Uma remuneração justa para o trabalhador e sustentável para a empresa", "Igualar todos os salários"], correct: 2, explanation: "O equilíbrio existe quando o trabalhador recebe de forma justa e a empresa mantém capacidade para investir e crescer." },
    { prompt: "Uma empresa paga salários tão elevados que deixa de conseguir investir. Qual é o risco?", options: ["Nenhum, os colaboradores ficam motivados", "Perder competitividade e enfrentar dificuldades que afetam todos os postos de trabalho", "Apenas uma redução do lucro dos sócios", "Atrair demasiados candidatos"], correct: 1, explanation: "Salários insustentáveis tiram capacidade de investir; a empresa perde competitividade e os postos de trabalho ficam em risco." },
    { prompt: "Qual destas práticas pode refletir o crescimento da empresa na valorização dos colaboradores?", options: ["Participação nos resultados", "Congelar salários até ao fim do crescimento", "Substituir aumentos por mais horas", "Distribuir todo o lucro pelos colaboradores"], correct: 0, explanation: "A participação nos resultados partilha o sucesso com quem contribuiu, sem comprometer a sustentabilidade." },
  ],
  "boas-praticas.definicao": [
    { prompt: "Boas práticas são apenas seguir procedimentos?", options: ["Sim, são regras escritas a cumprir", "Sim, são exigências legais", "Não, são uma cultura e um compromisso diário", "Não, são apenas recomendações opcionais"], correct: 2, explanation: "Boas práticas vão além de procedimentos: são uma cultura assumida no dia a dia." },
    { prompt: "Quem beneficia das boas práticas de uma empresa?", options: ["Sobretudo a gestão", "Colaboradores, clientes, fornecedores e a própria empresa", "Apenas os clientes", "Apenas os auditores"], correct: 1, explanation: "As boas práticas criam valor para todos os que se relacionam com a empresa." },
    { prompt: "Uma equipa só cumpre as boas práticas quando sabe que vai ser auditada. O que falta?", options: ["Encará-las como compromisso diário e cultura partilhada", "Mais auditorias", "Procedimentos mais detalhados", "Penalizações mais pesadas"], correct: 0, explanation: "Boas práticas funcionam quando são uma cultura, não uma obrigação cumprida apenas sob controlo." },
  ],
  "boas-praticas.beneficios": [
    { prompt: "Qual destes é um benefício das boas práticas?", options: ["Eliminam a necessidade de planeamento", "Reduzem erros e retrabalho", "Dispensam a formação", "Garantem lucro imediato"], correct: 1, explanation: "Processos bem definidos e cumpridos reduzem erros, retrabalho e desperdício." },
    { prompt: "Como afetam as boas práticas a reputação da empresa?", options: ["Não afetam: a reputação depende do marketing", "Afetam só a reputação interna", "Aumentam a confiança de clientes e parceiros", "Tornam a empresa mais lenta e menos atrativa"], correct: 2, explanation: "Consistência e qualidade constroem confiança e uma melhor reputação." },
    { prompt: "Que benefício das boas práticas apoia o crescimento sustentável?", options: ["A melhoria contínua", "A redução de pessoal", "A rigidez dos processos", "A eliminação de fornecedores"], correct: 0, explanation: "A melhoria contínua permite à empresa evoluir e crescer de forma sustentável." },
  ],
  "boas-praticas.aplicacao": [
    { prompt: "Onde se aplicam as boas práticas?", options: ["Sobretudo na área financeira", "Apenas em empresas certificadas", "Apenas na liderança", "Em todas as áreas: comunicação, planeamento, equipa, qualidade, segurança…"], correct: 3, explanation: "As boas práticas aplicam-se a todas as áreas e funções da organização." },
    { prompt: "Um cliente faz um pedido que a empresa não consegue cumprir no prazo pedido. Qual é a boa prática?", options: ["Aceitar e tentar cumprir de qualquer forma", "Comunicar com clareza o que é possível e propor uma alternativa", "Não responder até haver certeza", "Recusar sem explicar"], correct: 1, explanation: "No atendimento, cada contacto é uma oportunidade de reforçar a confiança com comunicação clara e respeito." },
    { prompt: "Um erro repete-se várias vezes. Qual é a boa prática para o resolver?", options: ["Identificar a causa e melhorar o processo", "Corrigir cada ocorrência rapidamente", "Identificar o responsável", "Aceitá-lo como parte do trabalho"], correct: 0, explanation: "Resolver problemas é identificar a causa e melhorar, para que o erro não se repita." },
  ],
  "boas-praticas.educacao-continua": [
    { prompt: "A quem se dirige a educação contínua numa boa empresa?", options: ["Apenas aos colaboradores recém-contratados", "A colaboradores, líderes, sócios, investidores e parceiros", "Apenas a quem tem funções técnicas", "Apenas aos gestores de topo"], correct: 1, explanation: "A aprendizagem não termina com a contratação nem com um cargo de responsabilidade: é para todos os que fazem a empresa funcionar." },
    { prompt: "Um empresário diz que a formação é um custo a cortar nos anos difíceis. O que defende o conteúdo?", options: ["Que tem razão, porque o lucro vem primeiro", "Que a formação só faz sentido nos anos bons", "Que é um investimento que prepara a empresa para as mudanças do mercado", "Que cada pessoa deve pagar a sua própria formação"], correct: 2, explanation: "A educação contínua reduz erros, aumenta a qualidade e prepara a empresa para o futuro; o verdadeiro custo é uma equipa que deixou de evoluir." },
    { prompt: "Qual destas práticas ajuda a tornar a aprendizagem um hábito na empresa?", options: ["Partilhar com a equipa o que se aprendeu numa formação", "Fazer formação apenas quando a lei obriga", "Guardar o conhecimento para garantir o lugar", "Deixar a formação para fora do horário, sem apoio"], correct: 0, explanation: "Quando quem aprende ensina a equipa, o conhecimento multiplica-se e a aprendizagem torna-se parte da cultura." },
  ],
  "boas-praticas.presenca-no-mercado": [
    { prompt: "O que significa, neste conteúdo, \"quem não é visto, não é lembrado\"?", options: ["Que a publicidade paga resolve a falta de visibilidade", "Que não basta a empresa existir: as pessoas que a representam devem ser reconhecidas pela positiva", "Que só os sócios devem aparecer em público", "Que estar em todos os eventos garante clientes"], correct: 1, explanation: "Uma empresa é conhecida sobretudo através das pessoas que a representam, e cada uma delas pode ser a razão pela qual um cliente a escolhe." },
    { prompt: "Que tipo de vestuário com identificação da empresa propõe o conteúdo para eventos?", options: ["Uniformes de trabalho iguais aos usados em obra", "Peças com o logótipo em grande destaque", "Qualquer roupa, porque a imagem não importa", "Peças elegantes, ao estilo social chique ou sport chique, com identificação discreta"], correct: 3, explanation: "Não se trata de um uniforme: são peças de qualidade, com a marca de forma elegante, que transmitem profissionalismo e pertença." },
    { prompt: "Um colaborador usa a roupa com a marca da empresa num evento e comporta-se mal. Porque é que isso é um problema?", options: ["Porque quem representa a empresa também pode prejudicar a sua reputação", "Não é um problema, se for fora do horário de trabalho", "Só seria um problema se fosse um sócio", "Porque a roupa deixa de poder ser usada"], correct: 0, explanation: "Estar presente é uma responsabilidade: quem veste a marca ou fala em nome da empresa representa-a, para o bem e para o mal." },
  ],
  "boas-pessoas.definicao": [
    { prompt: "O que define boas pessoas?", options: ["A competência técnica", "O cargo e a responsabilidade que têm", "Os seus valores e atitudes no dia a dia", "O sucesso profissional"], correct: 2, explanation: "Boas pessoas definem-se pelos valores e atitudes, e não pelo cargo ou pela competência técnica." },
    { prompt: "Porque estão as pessoas no centro das relações?", options: ["Porque as suas atitudes influenciam a confiança e a cooperação", "Porque substituem os processos", "Porque decidem sozinhas os resultados", "Porque as relações dependem apenas da hierarquia"], correct: 0, explanation: "As atitudes de cada pessoa influenciam a confiança e a qualidade das relações à sua volta." },
    { prompt: "Ser uma boa pessoa é descrito como…", options: ["Uma característica com que se nasce", "Uma escolha que se faz todos os dias", "Algo que depende do ambiente de trabalho", "Um estatuto que se conquista uma vez"], correct: 1, explanation: "Ser uma boa pessoa é uma escolha diária, visível em pequenos gestos como cumprir uma promessa." },
  ],
  "boas-pessoas.caracteristicas": [
    { prompt: "Um colega discorda de uma decisão. O que significa responder com empatia?", options: ["Concordar para evitar conflito", "Procurar compreender a perspetiva dele antes de responder", "Explicar que a decisão já está tomada", "Mudar de assunto"], correct: 1, explanation: "Empatia é compreender a perspetiva e os sentimentos dos outros." },
    { prompt: "Que valor é a base da confiança?", options: ["A simpatia", "A competência", "A honestidade", "A antiguidade"], correct: 2, explanation: "A honestidade é a base da confiança entre as pessoas." },
    { prompt: "Como se demonstra responsabilidade?", options: ["Assumindo as decisões e reparando os erros", "Evitando decisões arriscadas", "Explicando sempre o contexto dos erros", "Pedindo aprovação para tudo"], correct: 0, explanation: "Responsabilidade é assumir as próprias decisões e reparar as suas consequências." },
  ],
  "boas-pessoas.impacto": [
    { prompt: "Que efeito têm as atitudes de boas pessoas nas relações?", options: ["Tornam-nas mais formais", "Criam relações de confiança", "Não têm efeito nas relações profissionais", "Tornam-nas dependentes de uma pessoa"], correct: 1, explanation: "Boas atitudes criam relações de confiança, que fortalecem equipas e comunidades." },
    { prompt: "Como influenciam boas pessoas o ambiente de trabalho?", options: ["Tornam-no mais saudável e cooperante", "Só influenciam se forem chefias", "Tornam-no mais competitivo", "Não influenciam: o ambiente depende das regras"], correct: 0, explanation: "Respeito e cooperação tornam o ambiente de trabalho mais saudável." },
    { prompt: "Porque se diz que um bom exemplo se multiplica?", options: ["Porque é obrigatório imitá-lo", "Porque é recompensado financeiramente", "Porque inspira outras pessoas a fazer escolhas positivas", "Porque só funciona em equipas pequenas"], correct: 2, explanation: "O exemplo inspira outros a repetir comportamentos positivos, e o impacto propaga-se." },
  ],
  "interligacoes.introducao": [
    { prompt: "Uma empresa passa a usar materiais mais baratos para cortar custos. Qual é a consequência mais provável?", options: ["Um aumento duradouro do lucro", "Reclamações e perda de clientes, que acabam por reduzir as receitas", "Nenhuma, se os preços se mantiverem", "Apenas o departamento de compras é afetado"], correct: 1, explanation: "As consequências propagam-se: menos qualidade gera reclamações, perda de clientes e dificuldades financeiras." },
    { prompt: "Uma empresa investe na formação das equipas. Qual é a sequência de efeitos descrita?", options: ["Mais custos e menos lucro", "Equipas mais competentes, melhor serviço, clientes satisfeitos e mais negócio", "Colaboradores mais qualificados que saem para a concorrência", "Efeito apenas na equipa formada"], correct: 1, explanation: "Melhor formação aumenta a competência, melhora o serviço e a satisfação dos clientes, gerando mais negócio para reinvestir." },
    { prompt: "Porque raramente resolve uma única ação (como aumentar salários) os desafios de uma organização?", options: ["Porque as ações isoladas são sempre caras", "Porque os bons resultados surgem do equilíbrio entre todos os elementos ligados", "Porque só a gestão de topo pode resolver problemas", "Porque os problemas resolvem-se sozinhos com o tempo"], correct: 1, explanation: "Não existem soluções isoladas: os melhores resultados nascem do equilíbrio de um sistema em que tudo está ligado." },
  ],
};

export const tangleQuizzes: readonly NodeQuiz[] = Object.entries(seedsByNodeId).map(
  ([nodeId, seeds]) => quiz(nodeId, seeds),
);

export function getQuizForNode(nodeId: string) {
  return tangleQuizzes.find((quizDefinition) => quizDefinition.nodeId === nodeId) ?? null;
}
