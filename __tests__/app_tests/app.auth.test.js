const db = require("../../db/connection");
const request = require("supertest");
const app = require("../../app");

beforeEach(() => {
  process.env.APP_PASSWORD = "test-password";
});

afterAll(() => {
  return db.end();
});

describe("password protection", () => {
  test("GET 204: /api/login accepts the right password", async () => {
    await request(app)
      .get("/api/login")
      .set("Authorization", "Bearer test-password")
      .expect(204);
  });

  test("401: refuses a wrong password", async () => {
    const { body } = await request(app)
      .get("/api/login")
      .set("Authorization", "Bearer wrong")
      .expect(401);
    expect(body.msg).toBe("Unauthorised");
  });

  test.each([
    ["get", "/api/login"],
    ["get", "/api/plants"],
    ["post", "/api/plants"],
    ["delete", "/api/plants/1"],
    ["get", "/api/images/display_images"],
    ["delete", "/api/logs/1"],
  ])("401: %s %s refuses requests with no password", async (method, path) => {
    await request(app)[method](path).expect(401);
  });

  test("500: refuses everyone when APP_PASSWORD is not configured", async () => {
    delete process.env.APP_PASSWORD;
    const log = jest.spyOn(console, "error").mockImplementation(() => {});
    await request(app)
      .get("/api/plants")
      .set("Authorization", "Bearer undefined")
      .expect(500);
    log.mockRestore();
  });

  test("browser preflight requests work without a password", async () => {
    await request(app)
      .options("/api/plants")
      .set("Origin", "https://example.com")
      .set("Access-Control-Request-Method", "GET")
      .set("Access-Control-Request-Headers", "authorization")
      .expect(204);
  });
});
