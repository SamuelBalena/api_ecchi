const request = require("supertest");
const app = require("../src/app");
const Collection = require("../src/models/Collection");
const {
  connectTestDatabase,
  clearTestDatabase,
  disconnectTestDatabase
} = require("./setup");

beforeAll(connectTestDatabase);
afterEach(clearTestDatabase);
afterAll(disconnectTestDatabase);

describe("Posts", () => {
  it("deve criar, listar, buscar, atualizar e deletar um post", async () => {
    const collection = await Collection.create({
      name: "Colecao do post",
      description: "Descricao"
    });

    const createResponse = await request(app)
      .post("/posts")
      .send({
        difficulty: "facil",
        collectionId: collection._id.toString(),
        coverImage: "https://site.com/capa.jpg",
        language: "pt-BR",
        text: "Texto do post",
        images: ["https://site.com/imagem-1.jpg"]
      })
      .expect(201);

    expect(createResponse.body).toMatchObject({
      status: "success",
      message: "Post criado com sucesso",
      data: {
        difficulty: "facil",
        coverImage: "https://site.com/capa.jpg",
        language: "pt-BR",
        text: "Texto do post",
        images: ["https://site.com/imagem-1.jpg"]
      }
    });

    const postId = createResponse.body.data._id;

    const listResponse = await request(app).get("/posts").expect(200);
    expect(listResponse.body).toMatchObject({
      status: "success",
      message: "Posts listados com sucesso"
    });
    expect(listResponse.body.data).toHaveLength(1);
    expect(listResponse.body.data[0].collectionId.name).toBe("Colecao do post");

    const getResponse = await request(app).get(`/posts/${postId}`).expect(200);
    expect(getResponse.body).toMatchObject({
      status: "success",
      message: "Post encontrado com sucesso"
    });
    expect(getResponse.body.data.collectionId.name).toBe("Colecao do post");

    const updateResponse = await request(app)
      .put(`/posts/${postId}`)
      .send({ difficulty: "medio" })
      .expect(200);

    expect(updateResponse.body).toMatchObject({
      status: "success",
      message: "Post atualizado com sucesso",
      data: {
        difficulty: "medio"
      }
    });

    const deleteResponse = await request(app).delete(`/posts/${postId}`).expect(200);
    expect(deleteResponse.body).toEqual({
      status: "success",
      message: "Post deletado com sucesso"
    });

    const notFoundResponse = await request(app).get(`/posts/${postId}`).expect(404);
    expect(notFoundResponse.body).toEqual({
      status: "error",
      message: "Post nao encontrado"
    });
  });

  it("deve retornar erro ao criar post sem campos obrigatorios", async () => {
    const response = await request(app)
      .post("/posts")
      .send({ difficulty: "facil" })
      .expect(400);

    expect(response.body.status).toBe("error");
    expect(response.body.message).toContain("required");
  });
});
