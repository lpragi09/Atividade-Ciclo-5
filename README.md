# Atividade-Ciclo-5

API REST para gerenciamento de tarefas, desenvolvida com **Node.js**, **Express** e **PostgreSQL**, seguindo a arquitetura em camadas (Model, Repository, Service, Controller e Routes).

> Atividade Prática — **Organização e Arquitetura do Back-end** — Ciclo 5 (Unilavras).

## Stack

- Node.js + Express
- PostgreSQL (driver `pg`)
- `dotenv` para variáveis de ambiente
- `cors` para liberar requisições cross-origin
- `nodemon` para desenvolvimento

## Estrutura do projeto

```
api-tarefas/
├── .env.example
├── schema.sql
├── package.json
└── src/
    ├── app.js
    ├── config/pg.js
    ├── models/Tarefa.js
    ├── repositories/tarefaRepository.js
    ├── services/tarefaService.js
    ├── controllers/tarefaController.js
    └── routes/tarefaRoutes.js
```

## Como executar

### 1. Pré-requisitos

- Node.js 18+
- PostgreSQL rodando em `localhost:5432`

### 2. Instalação

```bash
git clone https://github.com/lpragi09/Atividade-Ciclo-5.git
cd Atividade-Ciclo-5
npm install
```

### 3. Variáveis de ambiente

Crie um arquivo `.env` na raiz com base no exemplo abaixo:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tarefas_db
DB_USER=postgres
DB_PASSWORD=postgres
PORT=3000
NODE_ENV=development
```

### 4. Criação do banco de dados

```bash
npm run db:create
```

### 5. Iniciar o servidor

```bash
npm run dev    # com nodemon
# ou
npm start
```

Servidor disponível em `http://localhost:3000`.

## Endpoints

| Método | Rota                          | Descrição                              |
|--------|-------------------------------|----------------------------------------|
| GET    | `/`                           | Health check da API                    |
| GET    | `/tarefas`                    | Lista todas as tarefas                 |
| GET    | `/tarefas?concluida=true`     | Filtra tarefas por status              |
| GET    | `/tarefas/:id`                | Busca uma tarefa por ID                |
| POST   | `/tarefas`                    | Cria uma nova tarefa                   |
| PUT    | `/tarefas/:id`                | Atualização completa                   |
| PATCH  | `/tarefas/:id`                | Atualização parcial                    |
| DELETE | `/tarefas/:id`                | Remove uma tarefa                      |

### Exemplos com `curl`

```bash
# Criar tarefa
curl -X POST http://localhost:3000/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Estudar Express", "descricao": "Revisar middlewares"}'

# Listar tarefas concluídas
curl "http://localhost:3000/tarefas?concluida=true"

# Atualização parcial
curl -X PATCH http://localhost:3000/tarefas/1 \
  -H "Content-Type: application/json" \
  -d '{"concluida": true}'
```

## Atividades implementadas

- [x] **Exercício 1** — Adicionado campo `descricao` ao Model `Tarefa` e adaptadas todas as camadas (Repository, Service, Controller).
- [x] **Exercício 2** — Adicionada rota `GET /tarefas?concluida=true` para filtrar tarefas por status.

## Autor

Luiz Paulo Ragi — Unilavras
