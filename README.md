# Cypress API Tests — RESTful Booker

[![Cypress API](https://github.com/nicolasnobrega77/cypress-restful-booker-api-tests/actions/workflows/cypress-api.yml/badge.svg)](https://github.com/nicolasnobrega77/cypress-restful-booker-api-tests/actions/workflows/cypress-api.yml)

## Objetivo

Demonstrar automação de API com criação de massa isolada, contrato, autenticação, autorização, CRUD, limpeza e CI.

## Cobertura

- health check e listagem de reservas;
- autenticação válida e inválida;
- criação, consulta, alteração parcial e exclusão;
- validação de tipos e campos do contrato JSON;
- rejeição de alteração sem autenticação;
- recurso inexistente;
- criação de massa própria e limpeza após a execução.

Os cenários documentados estão em [`docs/casos-de-teste.md`](docs/casos-de-teste.md).

## Executar

```bash
npm install
npm test
```

Modo interativo:

```bash
npm run open
```

## Decisões de engenharia

- `baseUrl` fica na configuração, não espalhada pelos testes.
- comandos reutilizáveis encapsulam autenticação e CRUD sem esconder assertions importantes.
- cada teste cria a própria reserva e tenta removê-la.
- cenários negativos usam `failOnStatusCode: false`.
- dados recebem nome único para reduzir colisões na API compartilhada.
- o cenário de validação de campos está como exercício exploratório porque o playground contém bugs intencionais e o contrato deve ser confirmado antes de fixar assertions.

## Decisões técnicas para revisão

1. Por que não usar um ID fixo?
2. Quando um retry ajuda e quando mascara flakiness?
3. Que testes devem rodar no PR e quais podem ficar na regressão noturna?
4. Como mover credenciais reais para secrets do CI?
5. Como substituir esta API pública por ambiente controlado ou mock em um pipeline de produção?

## Limite importante

`cy.request()` não passa pelo navegador: CORS não se aplica, `cy.intercept()` não captura a chamada e problemas de certificado TLS não são o foco desse comando. Para TLS, use uma validação específica fora do Cypress.

## API utilizada

[RESTful Booker](https://restful-booker.herokuapp.com/) é uma API pública destinada ao aprendizado de testes. O serviço é compartilhado, contém defeitos intencionais e reinicia seus dados periodicamente.

## Autor

[Nicolas Silva da Nobrega](https://github.com/nicolasnobrega77)
