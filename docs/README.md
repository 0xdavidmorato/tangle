# TANGLE

Experiência interativa de aprendizagem sobre organizações: um grafo de
conhecimento navegável em que tudo está ligado.

Toda a documentação oficial encontra-se em:

docs/PROJECT.md

Antes de alterar qualquer parte do sistema consulte:

- PROJECT.md
- ARCHITECTURE.md
- DECISIONS.md
- DOMAIN.md
- ENGINE_RULES.md
- ASSESSMENT_RULES.md

A documentação é a fonte de verdade do projeto.

## Execução local

`npm run dev`

## Validação antes de publicar

O workflow de publicação executa, por esta ordem:

| Comando | O que verifica |
| --- | --- |
| `npm run lint` | Regras de código (ESLint com a configuração do Next). |
| `npm test` | Regras de domínio, avaliação, layout e câmara. |
| `npm run typecheck` | Contratos TypeScript. |
| `npm run test:e2e` | Experiência no browser: teclado, foco, movimento, percurso guiado, ligações, linha temporal, certificado PDF, acessibilidade (axe) e enquadramento em portátil e telemóvel. |
| `npm run build` | Export estático para o GitHub Pages. |

Na primeira execução dos testes no browser, instale o browser de teste com
`npx playwright install chromium`.

## Versão publicada

https://0xdavidmorato.github.io/tangle/

O deploy é executado automaticamente por GitHub Actions após cada push para
`main`.

## Licença

© 2026 David Morato. Todos os direitos reservados. O código, o design, as
animações e os conteúdos estão protegidos por direitos de autor; ver
[LICENSE](../LICENSE). O identificador de autoria e o aviso publicado no site
estão em `authorship.json`.
