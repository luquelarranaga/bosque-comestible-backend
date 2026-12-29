const supertest = require("supertest");

process.env.APP_PASSWORD = "test-password";

// Works like supertest's request(app), but already logged in.
module.exports = (app) =>
  supertest
    .agent(app)
    .set("Authorization", `Bearer ${process.env.APP_PASSWORD}`);
