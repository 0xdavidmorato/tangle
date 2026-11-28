# Eficácia

## Eficácia real vs eficácia imaginária

Numa empresa, é fácil confundir **estar ocupado** com **ser produtivo**, e **estar presente** com **criar valor**.

A eficácia real mede-se pelo trabalho concluído, com qualidade, dentro do tempo previsto.

A eficácia imaginária mede-se pela sensação de esforço: as horas que se passam no local de trabalho, o cansaço que se sente e a convicção de que "quem fica até mais tarde é quem trabalha mais".

Esta diferença parece pequena, mas tem consequências profundas na justiça, na motivação e nos resultados de toda a organização.

---

## O cenário

Dois colaboradores exercem exatamente a mesma função, com as mesmas responsabilidades, e começaram a trabalhar na empresa com o mesmo ordenado.

O **Colaborador A** chega a horas, organiza o dia, concentra-se nas tarefas e cumpre as metas dentro do horário. Raramente fala sobre o quanto trabalha.

O **Colaborador B** queixa-se com frequência de que trabalha demais. Durante o horário dispersa-se com o telemóvel, com conversas, com redes sociais ou com jogos, e acaba por ficar depois da hora, por iniciativa própria, para terminar o que ficou por fazer. Com base nessas horas extra, considera que merece um ordenado melhor.

Ambos recebem as mesmas cinco tarefas, cada uma com cerca de 80 minutos de trabalho concentrado. O horário é das 9:00 às 18:00, com uma hora de almoço.

```tangle-timeline
{
  "title": "Um dia de trabalho: as mesmas cinco tarefas",
  "start": "09:00",
  "end": "20:00",
  "markers": [
    { "time": "18:00", "label": "Fim do horário" }
  ],
  "rows": [
    {
      "label": "Colaborador A",
      "summary": "5 tarefas concluídas em 8 horas, sem horas extra.",
      "segments": [
        { "minutes": 20, "kind": "work", "label": "Planeamento do dia" },
        { "minutes": 80, "kind": "work", "label": "Tarefa 1" },
        { "minutes": 10, "kind": "break", "label": "Pausa" },
        { "minutes": 80, "kind": "work", "label": "Tarefa 2" },
        { "minutes": 50, "kind": "work", "label": "Tarefa 3 (início)" },
        { "minutes": 60, "kind": "lunch", "label": "Almoço" },
        { "minutes": 30, "kind": "work", "label": "Tarefa 3 (conclusão)" },
        { "minutes": 80, "kind": "work", "label": "Tarefa 4" },
        { "minutes": 10, "kind": "break", "label": "Pausa" },
        { "minutes": 80, "kind": "work", "label": "Tarefa 5" },
        { "minutes": 40, "kind": "work", "label": "Revisão e preparação do dia seguinte" }
      ]
    },
    {
      "label": "Colaborador B",
      "summary": "As mesmas 5 tarefas em quase 10 horas: 3h15 de dispersão e 1h55 de horas extra.",
      "segments": [
        { "minutes": 25, "kind": "distraction", "label": "Chegada e conversa" },
        { "minutes": 45, "kind": "work", "label": "Tarefa 1 (início)" },
        { "minutes": 30, "kind": "distraction", "label": "Telemóvel e redes sociais" },
        { "minutes": 35, "kind": "work", "label": "Tarefa 1 (conclusão)" },
        { "minutes": 25, "kind": "distraction", "label": "Pausa prolongada" },
        { "minutes": 50, "kind": "work", "label": "Tarefa 2 (início)" },
        { "minutes": 30, "kind": "distraction", "label": "Telemóvel" },
        { "minutes": 60, "kind": "lunch", "label": "Almoço" },
        { "minutes": 30, "kind": "distraction", "label": "Conversa e jogos" },
        { "minutes": 30, "kind": "work", "label": "Tarefa 2 (conclusão)" },
        { "minutes": 40, "kind": "work", "label": "Tarefa 3 (início)" },
        { "minutes": 35, "kind": "distraction", "label": "Interrupções e redes sociais" },
        { "minutes": 40, "kind": "work", "label": "Tarefa 3 (conclusão)" },
        { "minutes": 45, "kind": "work", "label": "Tarefa 4 (início)" },
        { "minutes": 20, "kind": "distraction", "label": "Telemóvel" },
        { "minutes": 35, "kind": "overtime", "label": "Tarefa 4 (conclusão)" },
        { "minutes": 80, "kind": "overtime", "label": "Tarefa 5" }
      ]
    }
  ]
}
```

No final do dia, o resultado é o mesmo: cinco tarefas concluídas.

Mas o caminho foi muito diferente.

| | Colaborador A | Colaborador B |
|---|---|---|
| Tempo no local de trabalho (sem almoço) | 8h00 | 9h55 |
| Trabalho concentrado | 7h40 | 6h40 |
| Tempo disperso | 0h00 | 3h15 |
| Horas extra | 0h00 | 1h55 |
| Tarefas concluídas às 18:00 | 5 | 3 |

O Colaborador B **esteve mais tempo** na empresa.

Mas **não trabalhou mais**. Trabalhou, na verdade, menos tempo de forma concentrada do que o Colaborador A.

E num dia com mais tarefas, ou com mais interrupções, o trabalho que ficou por fazer passa para o dia seguinte, e para o seguinte, acumulando atrasos que afetam colegas e clientes.

---

## Horas extra não são sinónimo de mérito

Ficar depois da hora pode parecer dedicação. Muitas vezes, é apenas o reflexo de um tempo que não foi bem utilizado durante o horário.

Ser um bom funcionário é, justamente, **conseguir realizar o trabalho dentro do horário proposto**, com qualidade e sem prejudicar quem trabalha ao lado.

Quando as horas extra resultam da dispersão:

- a empresa paga mais, ou espera mais, pelo mesmo resultado;
- o cansaço do fim do dia aumenta a probabilidade de erros;
- os colegas que dependem desse trabalho ficam à espera;
- o equilíbrio entre a vida profissional e pessoal do próprio colaborador degrada-se;
- cria-se uma imagem de esforço que não corresponde ao valor criado.

---

## O momento da promoção

Surge uma oportunidade de promoção. A empresa analisa os resultados de ambos e escolhe o **Colaborador A**.

O Colaborador B sente-se injustiçado. Diz aos colegas que é ele quem "trabalha mais", porque é sempre o último a sair, e que a promoção devia ter sido sua.

Alguns colegas acreditam. Afinal, veem-no sempre a sair tarde.

É aqui que a diferença entre eficácia real e eficácia imaginária se torna um problema para toda a equipa.

### Porque a decisão é justa

Uma promoção significa assumir mais responsabilidades, muitas vezes coordenar outras pessoas e dar o exemplo.

A empresa não deve premiar quem passa mais horas no local de trabalho, mas quem demonstra:

- capacidade de cumprir metas dentro do tempo previsto;
- organização e gestão do tempo;
- qualidade consistente;
- fiabilidade, porque os outros podem contar com o seu trabalho;
- uma atitude que ajuda a equipa em vez de a sobrecarregar.

O Colaborador A demonstrou tudo isto. Promover o Colaborador B transmitiria à equipa uma mensagem perigosa: **que a dispersão compensada com horas extra vale mais do que a eficácia**.

### O impacto do boato

Quando um colaborador espalha uma versão injusta sobre um colega, os danos vão muito além da promoção:

- desvaloriza publicamente quem cumpriu o seu papel;
- cria divisões e desconfiança na equipa;
- incentiva outros a "parecerem ocupados" em vez de serem eficazes;
- prejudica a própria reputação de quem espalha o boato.

A alternativa madura é outra: pedir feedback à chefia, perceber os critérios que foram usados e definir um plano para melhorar.

---

## Meritocracia: o que é e o que não é

Meritocracia significa que o reconhecimento, a progressão e a valorização salarial acompanham o **valor que cada pessoa cria**.

Não significa premiar quem fala mais alto, quem parece mais ocupado ou quem passa mais horas no escritório.

Para que a meritocracia seja justa, a empresa também tem responsabilidades:

- **definir metas e critérios claros**, conhecidos por todos antes da avaliação;
- **medir resultados**, e não apenas presença;
- **explicar as decisões** com transparência, sobretudo as promoções;
- **dar feedback regular**, para que ninguém seja surpreendido;
- **distribuir o trabalho de forma equilibrada**.

### Quando as horas extra são legítimas

Nem todas as horas extra resultam de dispersão.

Picos de trabalho, urgências de clientes, falhas inesperadas ou equipas com falta de pessoas podem exigir esforço adicional. Nesses casos, as horas extra devem ser pedidas ou acordadas pela empresa e reconhecidas.

Se um colaborador eficaz precisa sistematicamente de horas extra para cumprir o que lhe é pedido, o problema não está no colaborador: está na carga de trabalho, e cabe à gestão resolvê-lo.

O ponto central não é condenar todas as horas extra. É deixar claro que **as horas extra não são, por si só, uma medida de mérito**.

---

## A visão do TANGLE

A eficácia de cada colaborador não afeta apenas o próprio trabalho.

Um colaborador eficaz entrega a tempo, permite que os colegas avancem, melhora o serviço ao cliente e cria valor que a empresa pode reinvestir, incluindo em melhores ordenados.

Um colaborador disperso atrasa processos, sobrecarrega a equipa e, quando o seu esforço aparente é confundido com mérito, desmotiva precisamente quem trabalha melhor.

Quando a empresa reconhece a eficácia real, todos ganham: os colaboradores sabem o que é valorizado, os clientes recebem um melhor serviço e o negócio torna-se mais sustentável.

---

## Para refletir

**Se tivesse de escolher quem coordena a sua equipa, escolheria quem sai mais tarde ou quem consegue fazer bem o trabalho dentro do horário?**

**E, olhando para o seu próprio dia: quanto do seu tempo é trabalho concentrado e quanto é tempo disperso?**

Um bom funcionário não se mede pelas horas que passa no trabalho, mas pelo valor que cria nas horas em que trabalha.
