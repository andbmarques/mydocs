const { db } = require("../db.js");

describe("DB", () => {
  test("AUTH", async () => {
    let pass;
    try {
      await db.authenticate();
      pass = true;
    } catch (error) {
      expect(error).toMatch("error");
    }
    expect(pass).toBe(true);
  });
  /*test("SYNC", async () => {
    let pass;
    try {
      await db.sync({ force: true });
      pass = true;
    } catch (error) {
      expect(error).toMatch("error");
    }
    expect(pass).toBe(true);
  });*/

});
