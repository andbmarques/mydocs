const { db } = require("../db");

beforeAll(async () => {
  await db.authenticate();
  await db.sync({ force: true });
});

afterAll(async () => {
  await db.sync({ force: true });
  await db.close();
});
