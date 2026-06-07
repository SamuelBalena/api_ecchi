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

describe("Status", () => {
  it("deve retornar status da API e do banco", async () => {
    const response = await request(app).get("/status").expect(200);

    expect(response.body).toMatchObject({
      status: "success",
      message: "Status da API consultado com sucesso",
      data: {
        api: "online",
        database: "connected"
      }
    });
    expect(response.body.data.timestamp).toBeDefined();
  });
});
