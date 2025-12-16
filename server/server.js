const bodyParser = require("body-parser");
const cors = require("cors");

const app = require("express")();

const userRouter = require("./routes/user.route");
const authRouter = require("./routes/auth.route");
const fileRouter = require("./routes/file.route");

app.use(bodyParser.json());
app.use(cors());

/*app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", this.toString(process.env.CLIENT_URL));
  res.header("Access-Control-Allow-Methods", "GET, PUT, POST");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});*/

app.use("/user", userRouter);
app.use("/auth", authRouter);
app.use("/file", fileRouter);

module.exports = app;
