const request = require("supertest");
const app = require("../server");

const AUTH_ROUTE_LOGGING = false;
const TESTUSER = "testuserauth";
const TESTPASS = "123";

let id;
let token;

beforeAll(async () => {
  await request(app)
    .post("/user/")
    .send({ username: TESTUSER, password: TESTPASS })
    .then((res) => (id = res.body.id));
});

describe("AUTH/ ROUTES", () => {
  test("POST /login", async () => {
    let resAuth;
    await request(app)
      .post("/auth/login")
      .send({ username: TESTUSER, password: TESTPASS })
      .then((res) => (resAuth = res));

    token = resAuth.body.token;


    if (AUTH_ROUTE_LOGGING) console.log("POST /login - ", resAuth.body.msg);

    expect(resAuth.statusCode).toBe(200);
    expect(resAuth.body).toHaveProperty("token");
  });

  test("GET /me", async () => {
    let resMe;
    await request(app)
      .get("/auth/me")
      .set({ authorization: `Bearer ${token}` })
      .then((res) => (resMe = res));

    if (AUTH_ROUTE_LOGGING) console.log("POST /login - ", resMe.body.msg);

    expect(resMe.statusCode).toBe(200);
    expect(resMe.body).toHaveProperty("user");
  });
});
