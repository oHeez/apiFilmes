# Publicar a API CopiFlix no Render

Guia rápido para disponibilizar a API na internet (exigência da entrega).

**Repositório:** https://github.com/oHeez/apiFilmes  
**Stack:** Node.js + TypeScript + Express + MongoDB Atlas

---

## 1. Pré-requisito no MongoDB Atlas (obrigatório)

Sem isso, o Render sobe a API, mas **não conecta no banco**.

1. Acesse [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Vá em **Network Access**
3. Clique em **Add IP Address**
4. Escolha **Allow Access from Anywhere** (`0.0.0.0/0`)
5. Confirme

Também tenha em mãos a string de conexão (`MONGODB_URI`), no formato:

```text
mongodb+srv://usuario:senha@cluster....mongodb.net/copiflix
```

> Não envie a string com senha em print/grupo público. Use só no painel do Render (Environment Variables).

---

## 2. Criar conta / login no Render

1. Acesse [https://render.com](https://render.com)
2. Faça login com a conta do **GitHub** (recomendado)
3. Autorize o Render a ver o repositório `apiFilmes`

---

## 3. Criar o Web Service

1. No dashboard: **New +** → **Web Service**
2. Selecione o repositório: **`oHeez/apiFilmes`**
3. Preencha:

| Campo | Valor |
|---|---|
| **Name** | `api-copiflix` |
| **Language / Runtime** | Node |
| **Branch** | `main` |
| **Root Directory** | (deixar vazio) |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | **Free** |

4. Em **Environment Variables**, adicione:

| Key | Value |
|---|---|
| `MONGODB_URI` | a string de conexão do Atlas |
| `NODE_VERSION` | `20` *(opcional, mas recomendado)* |

> **Não** precisa criar `PORT`. O Render define automaticamente.

5. Clique em **Create Web Service**
6. Espere o deploy terminar (geralmente 2 a 5 minutos)

---

## 4. Testar se está no ar

Quando o status ficar **Live**, o Render mostra uma URL tipo:

```text
https://api-copiflix.onrender.com
```

(ou similar — use a URL real do serviço)

Teste no navegador:

1. `https://SUA-URL.onrender.com/`  
   Resposta esperada: `API CopiFlix funcionando!`

2. `https://SUA-URL.onrender.com/filmes`  
   Resposta esperada: JSON com a lista de filmes

### Endpoints principais

| Método | Rota | O que faz |
|---|---|---|
| GET | `/filmes` | Lista todos |
| GET | `/filmes/:id` | Busca um filme |
| POST | `/filmes` | Cadastra |
| PUT | `/filmes/:id` | Atualiza |
| DELETE | `/filmes/:id` | Remove |

---

## 5. Observação importante (plano Free)

No plano gratuito, a API **adormece** após um tempo sem uso.  
A **primeira requisição** depois disso pode demorar cerca de **50 segundos**. Isso é normal.

---

## 6. Depois que publicar (para fechar a entrega)

Enviar para o Felipe:

1. URL pública da API (Render)
2. Confirmação de que `/` e `/filmes` abriram

Com isso, atualizamos:

- `README.md` do repositório
- PDF `Documentacao_da_API_REST.pdf` (trocar o placeholder da URL)

---

## Problemas comuns

### Deploy falhou no build
- Confirme Branch = `main`
- Build = `npm install`
- Start = `npm start`

### API sobe, mas `/filmes` dá erro 500
- `MONGODB_URI` errada ou faltando no Environment
- Network Access do Atlas sem `0.0.0.0/0`

### 404 na URL
- Serviço ainda não terminou o deploy
- URL copiada errada

---

## Checklist final

- [ ] Atlas liberou IP `0.0.0.0/0`
- [ ] Web Service criado no Render apontando para `oHeez/apiFilmes`
- [ ] `MONGODB_URI` configurada
- [ ] `npm start` como Start Command
- [ ] `GET /` responde
- [ ] `GET /filmes` responde com JSON
- [ ] URL enviada para a equipe
