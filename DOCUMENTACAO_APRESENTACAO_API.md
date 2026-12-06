# Documentação para apresentação — API Filmes (apiFilmes)

**Disciplina:** API REST (conteúdo alinhado à Aula 05 — Prof. Rafael Ferreira)  
**Projeto:** API CopiFlix — catálogo de filmes  
**Repositório:** https://github.com/oHeez/apiFilmes  
**API publicada:** https://apifilmes-jtx7.onrender.com  
**Entidade:** `Filme` · **Recurso:** `/filmes`

Use este material para estudar e responder perguntas do professor sobre **técnicas da aula** e **como elas aparecem no código**.

---

## 1. O que a API faz (em uma frase)

É uma API REST que permite **listar, consultar, cadastrar, atualizar e excluir filmes**, persistidos no **MongoDB Atlas**, seguindo o estilo REST com métodos HTTP e JSON.

---

## 2. Conceitos da aula aplicados no projeto

### 2.1 Cliente × Servidor e HTTP

| Conceito da aula | Como aparece na API |
|---|---|
| Cliente faz **requisição** | App CopiFlix (ou Postman/navegador) chama a URL |
| Servidor devolve **resposta** | Express responde com status HTTP + JSON |
| Protocolo **HTTP** | Rotas GET/POST/PUT/DELETE |

### 2.2 Métodos HTTP (intenção da operação)

| Método | Finalidade (aula) | No projeto |
|---|---|---|
| **GET** | Consultar | Listar todos / buscar por id |
| **POST** | Criar | Cadastrar filme |
| **PUT** | Substituir/atualizar | Atualizar filme |
| **DELETE** | Excluir | Remover filme |

> Na aula: o **método** diz a operação; o **caminho** identifica o recurso (substantivo), não verbos tipo `/listarFilmes`.

### 2.3 REST e recursos

- Recurso: **filmes** (coleção)
- Um filme: `/filmes/:id`
- Em `filmeRoutes.ts`:

```text
GET    /filmes
GET    /filmes/:id
POST   /filmes
PUT    /filmes/:id
DELETE /filmes/:id
```

### 2.4 JSON

- Troca de dados em JSON (parecido com objeto JS).
- `express.json()` no `server.ts` permite ler o **corpo** das requisições POST/PUT.
- Respostas usam `res.json(...)`.

### 2.5 Códigos de status HTTP

| Código | Significado | Quando a API usa |
|---|---|---|
| **200** | Sucesso | Listar, buscar, atualizar |
| **201** | Criado | POST com sucesso |
| **204** | Sucesso sem corpo | DELETE |
| **400** | Erro do cliente | Campos faltando / ID inválido |
| **404** | Não encontrado | Filme inexistente |
| **500** | Erro do servidor | Falha interna / banco |

### 2.6 Node.js, TypeScript, Express, MongoDB, Mongoose

| Tecnologia (aula) | Uso no projeto |
|---|---|
| **Node.js** | Executa a API no servidor |
| **TypeScript** | Tipagem (`IFilme`, Request/Response) |
| **Express** | Rotas e middlewares |
| **MongoDB Atlas** | Banco na nuvem (documentos/coleções) |
| **Mongoose** | Model `Filme` + conexão |
| **dotenv** | Lê `MONGODB_URI` e `PORT` do ambiente |
| **cors** | Permite o app/mobile acessar a API |

### 2.7 Programação assíncrona (`async` / `await`)

- Operações de banco **demoram** → não podem travar tudo de forma síncrona.
- Controllers e `conectarBanco` usam `async/await`.
- Exemplo mental da aula: `const dados = await buscarDados()`.

---

## 3. Arquitetura do código (camadas)

Fluxo de uma requisição:

```text
HTTP → server.ts → routes → controller → service → model (Mongoose) → MongoDB
```

| Arquivo | Responsabilidade | Por quê separar? |
|---|---|---|
| `src/server.ts` | Sobe o Express, CORS, JSON, conecta DB, monta rotas | Ponto de entrada |
| `src/config/database.ts` | `mongoose.connect(MONGODB_URI)` | Isola configuração do banco |
| `src/routes/filmeRoutes.ts` | Mapeia URL → função do controller | Só roteamento |
| `src/controllers/filmeController.ts` | Valida entrada, define **status HTTP**, chama service | Camada HTTP |
| `src/services/filmeService.ts` | Regras de acesso aos dados (`find`, `create`…) | Lógica de dados |
| `src/models/Filme.ts` | Schema + interface do documento | Forma do filme no banco |

**Pergunta típica:** “Por que não colocar tudo no `server.ts`?”  
**Resposta:** organização — cada arquivo tem uma responsabilidade; fica igual ao fluxo da aula (rotas, model, operações no banco) e mais fácil de manter/testar.

---

## 4. Modelo de dados (`Filme`)

Definido em `src/models/Filme.ts`:

| Campo | Tipo | Obrigatório | Observação |
|---|---|---|---|
| `_id` | ObjectId | automático | Gerado pelo Mongo |
| `titulo` | string | sim (validado no POST) | |
| `genero` | string | sim | |
| `ano` | number | sim | |
| `direcao` | string | sim | |
| `duracao` | string | sim | Ex.: `"2h 17min"` |
| `sinopse` | string | sim | |
| `imagem` | string | não | URL da capa |
| `assistido` | boolean | não | Default `false` |

Coleção no Mongo: **`filmes`**.

---

## 5. Endpoints (o que falar na apresentação)

### GET `/filmes` — listar todos
- **Finalidade:** devolver o catálogo inteiro.
- **Query opcional:** `?genero=Drama` e/ou `?assistido=true|false` (filtro).
- **Status:** `200` ou `500`.
- **Service:** `Filme.find(filtro)`.

### GET `/filmes/:id` — consultar um
- **Parâmetro de rota:** `id` (ObjectId).
- **Status:** `200`, `404`, `400` (id inválido).
- **Service:** `Filme.findById(id)`.

### POST `/filmes` — inserir
- **Corpo JSON:** campos obrigatórios validados no controller.
- **Status:** `201`, `400`, `500`.
- **Service:** `Filme.create(dados)`.

### PUT `/filmes/:id` — atualizar
- **Rota + corpo JSON** com campos a alterar.
- **Status:** `200`, `404`, `400`.
- **Service:** `Filme.findByIdAndUpdate(id, dados, { new: true })`  
  (`new: true` = devolve o documento **já atualizado**).

### DELETE `/filmes/:id` — excluir
- **Status:** `204` (sem corpo), `404`, `400`.
- **Service:** `Filme.findByIdAndDelete(id)`.

---

## 6. Trechos importantes do código (para explicar)

### Subir o servidor (`server.ts`)
1. `cors()` → app de outro domínio/IP pode chamar a API  
2. `express.json()` → lê JSON do body  
3. `app.use("/filmes", filmeRoutes)` → prefixo do recurso  
4. `await conectarBanco()` **antes** de `listen`  
5. `PORT` vem do ambiente (no Render o serviço define a porta)

### Validação no POST (`filmeController.ts`)
- Se faltar `titulo`, `genero`, `ano`, `direcao`, `duracao` ou `sinopse` → **400** com mensagem.
- Isso é regra de **entrada HTTP** (controller), não do schema sozinho.

### DNS no `server.ts`
- `dns.setServers(["1.1.1.1", "8.8.8.8"])` ajuda a resolver o host do Atlas em algumas redes (problema de DNS local).

---

## 7. Publicação (entrega da disciplina de API)

| Item | Situação esperada |
|---|---|
| Código no GitHub | https://github.com/oHeez/apiFilmes |
| API no Render | https://apifilmes-jtx7.onrender.com |
| PDF de documentação dos endpoints | `Documentacao_da_API_REST.pdf` |
| `.env` **não** vai pro Git | está no `.gitignore` |

**Render (resumo):** Web Service → repo `apiFilmes` → Build `npm install` → Start `npm start` → env `MONGODB_URI`.  
Plano free: pode “dormir”; 1ª requisição ~50s.

---

## 8. “Como você fez?” / “O que você utilizou?” (treino oral)

Responda em 3 partes: **o que usei → onde no código → para que serve**.

### Criar a API
**P: Como você fez a API?**  
**R:** Utilizei **Node.js** com **TypeScript**, o framework **Express** para as rotas HTTP, e **MongoDB Atlas** com **Mongoose** para persistir os filmes. O ponto de entrada é `src/server.ts`.

### Organizar o código
**P: Como você organizou o projeto?**  
**R:** Separei em camadas:
- `routes` → só mapeia URL para função  
- `controllers` → valida e devolve status HTTP  
- `services` → fala com o banco  
- `models` → schema do filme  
Assim cada arquivo tem uma responsabilidade.

### Listar filmes
**P: Como você lista todos os registros?**  
**R:** Rota **`GET /filmes`**. No service uso `Filme.find(...)`. O controller responde **200** com o array JSON.

### Buscar um filme
**P: Como você consulta um registro específico?**  
**R:** **`GET /filmes/:id`**. Uso `Filme.findById(id)`. Se não achar → **404**; se o id for inválido → **400**.

### Cadastrar
**P: Como você insere um filme?**  
**R:** **`POST /filmes`** com corpo JSON. No controller valido os campos obrigatórios; se faltar algo → **400**. Se ok, `Filme.create` e respondo **201**.

### Atualizar
**P: Como você modifica um filme?**  
**R:** **`PUT /filmes/:id`** com JSON no body. Uso `findByIdAndUpdate` com `{ new: true }` para devolver o documento já atualizado (**200**).

### Excluir
**P: Como você exclui?**  
**R:** **`DELETE /filmes/:id`**. Uso `findByIdAndDelete`. Sucesso → **204** (sem corpo).

### Ler o JSON do body
**P: Como a API lê o que o cliente envia no POST/PUT?**  
**R:** No `server.ts` usei o middleware **`express.json()`**. Sem isso o `req.body` não vem preenchido.

### Permitir o app acessar a API
**P: O que você usou para o celular/navegador conseguir chamar a API?**  
**R:** O middleware **`cors()`** no Express.

### Banco de dados
**P: Onde os dados ficam salvos?**  
**R:** No **MongoDB Atlas** (nuvem). A conexão é `mongoose.connect(process.env.MONGODB_URI)` em `config/database.ts`. Cada filme é um **documento** na coleção **`filmes`**.

### Assíncrono
**P: Por que usa async/await?**  
**R:** Porque acessar o banco é operação demorada. Com `async/await` a função espera o resultado da Promise sem misturar a ordem do código de forma confusa (conceito da aula).

### Variáveis de ambiente
**P: Como você guarda a string do Mongo?**  
**R:** No arquivo **`.env`** / variáveis do Render, lidas com **dotenv**. O `.env` não vai para o GitHub (`.gitignore`), só o `.env.example`.

### Publicação
**P: Como a API fica acessível na internet?**  
**R:** Código no **GitHub** e serviço no **Render** (`npm install` + `npm start`), com `MONGODB_URI` configurada no painel.

---

## 8.1 Outras perguntas curtas (conceitos)

**O que é REST?** Expor recursos via HTTP; o método diz a operação.  
**Por que `/filmes` e não `/listarFilmes`?** Substantivo = recurso; verbo fica no GET/POST…  
**200 vs 201 vs 204?** Sucesso geral / criado / sucesso sem corpo.  
**O que é Mongoose?** Biblioteca para conectar e modelar documentos no Mongo.

---

## 9. Roteiro sugerido de apresentação (2–3 min)

1. Problema: app precisa persistir filmes → API REST  
2. Recurso `/filmes` + 5 operações CRUD  
3. Mostrar camadas (route → controller → service → model)  
4. Demonstrar no navegador/Postman: GET lista, POST um filme  
5. Citar GitHub + Render + PDF  

---

## 10. Arquivos para revisar antes da banca

- `src/server.ts`
- `src/routes/filmeRoutes.ts`
- `src/controllers/filmeController.ts`
- `src/services/filmeService.ts`
- `src/models/Filme.ts`
- `src/config/database.ts`
- `Documentacao_da_API_REST.pdf`
