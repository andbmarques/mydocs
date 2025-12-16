require("dotenv").config({ quiet: true });

const router = require("express").Router();

const jwt = require("jsonwebtoken");

router.use(async (req, res, next) => {
  const authorization = req.headers["authorization"];

  if (!authorization)
    return res
      .status(400)
      .json({ status: "BAD REQUEST", msg: "Authorization header missing" });

  const token = authorization.split(" ")[1];

  if (!token)
    return res
      .status(400)
      .json({ status: "BAD REQUEST", msg: "Invalid token format" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err)
      return res
        .status(401)
        .json({ status: "UNAUTHORIZED", msg: "Invalid token" });
    else next()
  });
});

module.exports = router;
