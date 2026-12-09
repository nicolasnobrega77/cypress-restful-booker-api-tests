# Casos de teste automatizados

## Escopo

Suíte de smoke e regressão da API pública RESTful Booker. Os testes usam massa fictícia, geram identificadores próprios e tentam remover os registros criados.

| ID | Caso de teste | Tipo | Prioridade | Spec |
| --- | --- | --- | --- | --- |
| CT-001 | Validar disponibilidade pelo `GET /ping` | API/Smoke | Crítica | `01-smoke-and-auth.cy.js` |
| CT-002 | Validar listagem de identificadores pelo `GET /booking` | API/Smoke | Alta | `01-smoke-and-auth.cy.js` |
| CT-003 | Validar geração de token com credenciais válidas | API/Smoke | Crítica | `01-smoke-and-auth.cy.js` |
| CT-004 | Validar rejeição lógica de credenciais inválidas | Segurança/Negativo | Crítica | `01-smoke-and-auth.cy.js` |
| CT-005 | Validar criação, consulta, alteração e exclusão de reserva | API/Regressão | Crítica | `02-booking-crud.cy.js` |
| CT-006 | Validar tipos e campos retornados na criação | Contrato/Regressão | Alta | `03-contract-and-negative.cy.js` |
| CT-007 | Validar rejeição de alteração sem autenticação | Segurança/Negativo | Crítica | `03-contract-and-negative.cy.js` |
| CT-008 | Validar resposta para reserva inexistente | API/Negativo | Alta | `03-contract-and-negative.cy.js` |

## Resultados esperados

### CT-001 — Health check

1. Enviar `GET /ping`.
2. Validar HTTP `201`.
3. Registrar a duração e validar o teto didático de cinco segundos, sem tratá-lo como SLA do serviço público.

### CT-002 — Listagem

1. Enviar `GET /booking`.
2. Validar HTTP `200` e conteúdo JSON.
3. Validar que a resposta é uma lista e que registros existentes possuem `bookingid` numérico.

### CT-003 — Autenticação válida

1. Enviar as credenciais públicas do playground para `POST /auth`.
2. Validar HTTP `200`.
3. Validar token textual não vazio.

### CT-004 — Autenticação inválida

1. Enviar credenciais inválidas para `POST /auth`.
2. Validar ausência de token e retorno `Bad credentials`.

### CT-005 — Ciclo completo

1. Criar massa única em `POST /booking`.
2. Consultar o ID e comparar os dados persistidos.
3. Alterar parcialmente com token e confirmar preservação dos demais campos.
4. Excluir a reserva e confirmar `404` na consulta posterior.

### CT-006 — Contrato

1. Criar uma reserva válida.
2. Validar campos obrigatórios e tipos de `firstname`, `totalprice`, `depositpaid` e `bookingdates`.

### CT-007 — Autorização

1. Criar uma reserva válida.
2. Enviar `PATCH` sem token.
3. Validar HTTP `403`.

### CT-008 — Recurso inexistente

1. Consultar um identificador inexistente.
2. Validar HTTP `404`.

## Riscos residuais

- indisponibilidade e reinicialização periódica da API compartilhada;
- comportamento intencionalmente defeituoso do playground;
- regras de campos inválidos que não estão formalizadas no contrato;
- o teto de tempo é didático e não representa SLA.

