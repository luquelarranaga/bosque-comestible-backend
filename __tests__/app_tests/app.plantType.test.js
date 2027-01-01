const db = require("../../db/connection");
const data = require("../../db/data/test-data/index");
const seed = require("../../db/seeds/seed");
const request = require("../../test-utils/authedRequest");
const app = require("../../app");

beforeEach(() => seed(data));
afterAll(() => db.end());

const newPlant = {
  species: "olive tree",
  latitude: 38.131,
  longitude: -4.776,
  created_at: new Date(),
  log_date: new Date(),
  body: "planted today",
  image_date: "30/04/2026",
  img_url: ["https://example.com/olive.jpg"],
};

describe("plant_type", () => {
  test("GET /api/plants includes the type of each plant", async () => {
    const { body } = await request(app).get("/api/plants").expect(200);
    expect(body.plants.length).toBeGreaterThan(0);
    body.plants.forEach((plant) => {
      expect(plant.plant_type).toBeOneOf(["tree", "shrub", "herb"]);
    });
  });

  test("POST saves the type", async () => {
    const { body } = await request(app)
      .post("/api/plants")
      .send({ ...newPlant, plant_type: "tree" })
      .expect(201);
    expect(body.newPlant.plant.plant_type).toBe("tree");
  });

  test("POST still works without a type", async () => {
    const { body } = await request(app)
      .post("/api/plants")
      .send(newPlant)
      .expect(201);
    expect(body.newPlant.plant.plant_type).toBeNull();
  });

  test("POST responds with 400 when the type is not recognised", async () => {
    const { body } = await request(app)
      .post("/api/plants")
      .send({ ...newPlant, plant_type: "rock" })
      .expect(400);
    expect(body.msg).toBe("Invalid plant type");
  });

  test("PATCH updates only the type", async () => {
    const { body } = await request(app)
      .patch("/api/plants/3")
      .send({ plant_type: "herb" })
      .expect(200);
    expect(body.plant.plant_type).toBe("herb");
    expect(body.plant.species).toBe(data.plantsData[2].species);
  });

  test("PATCH responds with 400 when the type is not recognised", async () => {
    const { body } = await request(app)
      .patch("/api/plants/3")
      .send({ plant_type: "rock" })
      .expect(400);
    expect(body.msg).toBe("Invalid plant type");
  });
});
