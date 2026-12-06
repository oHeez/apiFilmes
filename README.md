# API CopiFlix

API REST de catálogo de filmes desenvolvida para o aplicativo **CopiFlix** (Dispositivos Móveis — 2ª unidade, IFPE Garanhuns).

## Integrantes
- Rodrigo Souto Viana Lira
- Felipe Tavares da Costa
- Pablo Rafael Soares Rocha

## Tecnologias
- Node.js + TypeScript (`tsx`)
- Express
- MongoDB Atlas + Mongoose
- dotenv e cors

## Como rodar localmente

1. Instale as dependências:
```bash
npm install
```

2. Crie um arquivo `.env` baseado no `.env.example` com a sua string de conexão do MongoDB Atlas:
```env
PORT=3000
MONGODB_URI=sua_string_de_conexao_mongodb_atlas
```

3. Inicie o servidor:
```bash
npm run dev
```

## Repositório
- https://github.com/oHeez/apiFilmes

## API publicada
- `<PREENCHER: https://seu-servico.onrender.com>`
> **Nota:** No plano gratuito do Render, a API adormece após inatividade; a primeira requisição pode levar cerca de 50 segundos.

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/filmes` | Lista todos os filmes (aceita `?genero=` e `?assistido=true\|false`) |
| GET | `/filmes/:id` | Consulta um filme específico pelo ID |
| POST | `/filmes` | Cadastra um novo filme |
| PUT | `/filmes/:id` | Atualiza um filme existente pelo ID |
| DELETE | `/filmes/:id` | Remove um filme existente pelo ID |
