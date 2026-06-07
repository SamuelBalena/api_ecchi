const request = require("supertest");
const app = require("../src/app");
const {
  connectTestDatabase,
  clearTestDatabase,
  disconnectTestDatabase
} = require("./setup");

beforeAll(connectTestDatabase);
afterEach(clearTestDatabase);
afterAll(disconnectTestDatabase);

describe("Collections", () => {
  it("deve criar, listar, atualizar e deletar uma colecao", async () => {
    const createResponse = await request(app)
      .post("/collections")
      .send({
        name: "Colecao teste",
        description: "Descricao teste"
      })
      .expect(201);

    expect(createResponse.body).toMatchObject({
      status: "success",
      message: "Colecao criada com sucesso",
      data: {
        name: "Colecao teste",
        description: "Descricao teste"
      }
    });

    const collectionId = createResponse.body.data._id;

    const listResponse = await request(app).get("/collections").expect(200);
    expect(listResponse.body).toMatchObject({
      status: "success",
      message: "Colecoes listadas com sucesso"
    });
    expect(listResponse.body.data).toHaveLength(1);

    const updateResponse = await request(app)
      .put(`/collections/${collectionId}`)
      .send({ name: "Colecao atualizada" })
      .expect(200);

    expect(updateResponse.body).toMatchObject({
      status: "success",
      message: "Colecao atualizada com sucesso",
      data: {
        name: "Colecao atualizada"
      }
    });

    const deleteResponse = await request(app).delete(`/collections/${collectionId}`).expect(200);
    expect(deleteResponse.body).toEqual({
      status: "success",
      message: "Colecao deletada com sucesso"
    });

    const notFoundResponse = await request(app).get(`/collections/${collectionId}`).expect(404);
    expect(notFoundResponse.body).toEqual({
      status: "error",
      message: "Colecao nao encontrada"
    });
  });

  it("deve retornar erro ao criar colecao sem nome", async () => {
    const response = await request(app)
      .post("/collections")
      .send({ description: "Sem nome" })
      .expect(400);

    expect(response.body.status).toBe("error");
    expect(response.body.message).toContain("name");
  });
});
