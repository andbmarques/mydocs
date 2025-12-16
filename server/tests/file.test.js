const request = require("supertest");
const app = require("../server.js");
const path = require("path");

const FILE_ROUTE_LOGGING = false;
const TESTUSER = "testuserfile";
const TESTPASS = "123";

let id;
let token;
let fileId;

beforeAll(async () => {
  await request(app)
    .post("/user/")
    .send({ username: TESTUSER, password: TESTPASS })
    .then((res) => (id = res.body.id));

  await request(app)
    .post("/auth/login")
    .send({ username: TESTUSER, password: TESTPASS })
    .then((res) => (token = res.body.token));

  await request(app)
    .post("/file/upload")
    .attach("file", path.join(__dirname, "test.pdf"))
    .set({ authorization: `Bearer ${token}` })
    .then((res) => (fileId = res.body.file.id))
    .catch((err) => console.log(err));
});

describe("FILE/ ROUTES", () => {
  test("GET /:id", async () => {
    let resGet;
    await request(app)
      .get(`/file/${fileId}`)
      .set({ authorization: `Bearer ${token}` })
      .then((res) => (resGet = res))
      .catch((err) => console.log(err));

    expect(resGet.statusCode).toBe(200);
    expect(resGet.body).toHaveProperty("file");
  });

  test("POST /upload", async () => {
    let resPost;

    await request(app)
      .post("/file/upload")
      .attach("file", path.join(__dirname, "test.pdf"))
      .set({ authorization: `Bearer ${token}` })
      .then((res) => (resPost = res))
      .catch((err) => console.log(err));

    expect(resPost.statusCode).toBe(200);
    expect(resPost.body).toHaveProperty("file");
  });
});
