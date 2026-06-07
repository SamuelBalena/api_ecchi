const request = require("supertest");
const app = require("../src/app");
const User = require("../src/models/User");
const {
  connectTestDatabase,
  clearTestDatabase,
  disconnectTestDatabase
} = require("./setup");

beforeAll(connectTestDatabase);
afterEach(clearTestDatabase);
afterAll(disconnectTestDatabase);

describe("Users", () => {
  it("deve criar, listar, atualizar e deletar um usuario", async () => {
    const createResponse = await request(app)
      .post("/users")
      .send({
        name: "Admin",
        email: "admin@email.com",
        password: "123456",
        role: "ADMIN"
      })
      .expect(201);

    expect(createResponse.body).toMatchObject({
      status: "success",
      message: "Usuario criado com sucesso",
      data: {
        name: "Admin",
        email: "admin@email.com",
        role: "ADMIN"
      }
    });
    expect(createResponse.body.data.password).toBeUndefined();

    const userId = createResponse.body.data._id;
    const userInDatabase = await User.findById(userId).select("+password");
    expect(userInDatabase.password).not.toBe("123456");

    const listResponse = await request(app).get("/users").expect(200);
    expect(listResponse.body).toMatchObject({
      status: "success",
      message: "Usuarios listados com sucesso"
    });
    expect(listResponse.body.data).toHaveLength(1);
    expect(listResponse.body.data[0].password).toBeUndefined();

    const updateResponse = await request(app)
      .put(`/users/${userId}`)
      .send({ name: "Usuario atualizado", role: "USUARIO" })
      .expect(200);

    expect(updateResponse.body).toMatchObject({
      status: "success",
      message: "Usuario atualizado com sucesso",
      data: {
        name: "Usuario atualizado",
        role: "USUARIO"
      }
    });

    const deleteResponse = await request(app).delete(`/users/${userId}`).expect(200);
    expect(deleteResponse.body).toEqual({
      status: "success",
      message: "Usuario deletado com sucesso"
    });

    const notFoundResponse = await request(app).get(`/users/${userId}`).expect(404);
    expect(notFoundResponse.body).toEqual({
      status: "error",
      message: "Usuario nao encontrado"
    });
  });

  it("deve retornar erro para role invalida", async () => {
    const response = await request(app)
      .post("/users")
      .send({
        name: "Teste",
        email: "teste@email.com",
        password: "123456",
        role: "EDITOR"
      })
      .expect(400);

    expect(response.body.status).toBe("error");
    expect(response.body.message).toContain("role");
  });
});
