const request = require("supertest");
const app = require("../server.js");

const USER_ROUTE_LOGGING = false;
const TESTUSER = "testuser";
const TESTPASS = "123";

let id;
let token;

beforeAll(async () => {
  await request(app)
    .post("/user/")
    .send({ username: TESTUSER, password: TESTPASS })
    .then((res) => (id = res.body.id));

  await request(app)
    .post("/auth/login")
    .send({ username: TESTUSER, password: TESTPASS })
    .then((res) => (token = res.body.token));
});

describe("USER/ ROUTES", () => {
  test("GET /:id", async () => {
    const res = await request(app).get(`/user/${id}`);

    if (USER_ROUTE_LOGGING) console.log("GET /:id - ", res.body.msg);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("user");
  });

  test("POST /", async () => {
    let resCreate;
    let resAuth;
    let resDelete;

    await request(app)
      .post("/user/")
      .send({ username: "temp", password: "123" })
      .then((res) => (resCreate = res));

    await request(app)
      .post("/auth/login")
      .send({ username: "temp", password: "123" })
      .then((res) => (resAuth = res));

    await request(app)
      .delete(`/user/${resCreate.body.id}`)
      .set({ authorization: `Bearer ${resAuth.body.token}` })
      .then((res) => (resDelete = res));

    if (USER_ROUTE_LOGGING) console.log("POST / - ", resCreate.body.msg);

    expect(resCreate.statusCode).toBe(200);
    expect(resAuth.statusCode).toBe(200);
    expect(resDelete.statusCode).toBe(200);
    expect(resCreate.body).toHaveProperty("id");
  });

  test("PUT /:id", async () => {
    const res = await request(app)
      .put(`/user/${id}`)
      .set({ authorization: `Bearer ${token}` })
      .send({ username: "admin" });

    if (USER_ROUTE_LOGGING) console.log("PUT /:id - ", res.body.msg);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id");
  });

  test("DELETE /:id", async () => {
    const res = await request(app)
      .delete(`/user/${id}`)
      .set({ authorization: `Bearer ${token}` });

    if (USER_ROUTE_LOGGING) console.log("DELETE /:id - ", res.body.msg);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id");
  });
});
