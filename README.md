# API Ecchi Blog

API simples com Node.js, Express e MongoDB para gerenciar posts, colecoes e usuarios.

## Instalar

```bash
npm install
```

Copie o arquivo `.env.example` para `.env` e ajuste a conexao do MongoDB:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/ecchi_blog
```

## Rodar

```bash
npm run dev
```

## Testes

```bash
npm test
```

## Swagger

Depois de iniciar a API, acesse:

```text
http://localhost:3000/api-docs
```

## Padrao de resposta

Todas as rotas retornam `status` e `message` para facilitar feedback no front.

Resposta de sucesso:

```json
{
  "status": "success",
  "message": "Operacao realizada com sucesso",
  "data": {}
}
```

Resposta de erro:

```json
{
  "status": "error",
  "message": "Mensagem explicando o erro"
}
```

## Rotas

### Status

- `GET /status`

### Posts

- `POST /posts`
- `GET /posts`
- `GET /posts/:id`
- `PUT /posts/:id`
- `DELETE /posts/:id`

Exemplo de body:

```json
{
  "title": {
    "pt": "Titulo em PT",
    "en": "Title in EN",
    "jp": "Titulo em JP"
  },
  "content": {
    "pt": {
      "time": 1781160000000,
      "blocks": [
        {
          "id": "abc123",
          "type": "paragraph",
          "data": {
            "text": "Texto com <b>formatacao</b>."
          }
        }
      ],
      "version": "2.31.0"
    },
    "en": { "time": 0, "blocks": [], "version": "2.31.0" },
    "jp": { "time": 0, "blocks": [], "version": "2.31.0" }
  },
  "difficulty": "facil",
  "collectionId": null,
  "coverImage": "data:image/png;base64,...",
  "language": "pt-BR",
  "text": "Titulo em PT\n\nTexto puro extraido do conteudo PT",
  "images": ["data:image/png;base64,..."]
}
```

### Colecoes

- `POST /collections`
- `GET /collections`
- `GET /collections/:id`
- `PUT /collections/:id`
- `DELETE /collections/:id`

Exemplo de body:

```json
{
  "name": "Nome da colecao",
  "description": "Descricao opcional"
}
```

### Usuarios

- `POST /users`
- `GET /users`
- `GET /users/:id`
- `PUT /users/:id`
- `DELETE /users/:id`

Exemplo de body:

```json
{
  "name": "Admin",
  "email": "admin@email.com",
  "password": "123456",
  "role": "ADMIN"
}
```

Roles permitidas:

- `USUARIO`
- `ADMIN`
