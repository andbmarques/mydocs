const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/User.model");
require("dotenv").config({ quiet: true });

const login = async (req, res) => {
  const { username, password } = req.body;

  if ((!username && !password) || !username || !password)
    return res
      .status(400)
      .json({ status: "BAD REQUEST", msg: "Missing username and/or password" });

  let user;

  try {
    user = await UserModel.findOne({ where: { username: username } });
  } catch (error) {
    return res.status(404).json({ status: "NOT FOUND", msg: "User not found" });
  }

  let verified;

  try {
    verified = await bcrypt.compare(password, user.password);
  } catch (error) {
    return res.status(500).json({
      status: "INTERNAL SERVER ERROR",
      msg: "Error validating password.",
    });
  }

  let token;
  let id = user.id;

  if (verified)
    token = jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES,
    });

  if (verified) {
    return res.status(200).json({
      status: "OK",
      msg: "Authenticated successfully",
      token: token,
      user: { id: user.id, username: user.username },
    });
  } else
    return res
      .status(400)
      .json({ status: "BAD REQUEST", msg: "Username or Password invalid" });
};

const me = async (req, res) => {
  try {
    const authorization = req.headers.authorization;
    const token = authorization.split(" ")[1];

    if (token === "undefined" || !token)
      return res
        .status(400)
        .json({ status: "BAD REQUEST", msg: "Authorization header missing" });

    const userId = await jwt.verify(token, process.env.JWT_SECRET).id;

    if (!userId)
      return res
        .status(404)
        .json({ status: "NOT FOUND", msg: "User ID is missing" });

    const user = await UserModel.findByPk(userId);

    if (!user)
      return res
        .status(404)
        .json({ status: "NOT FOUND", msg: "User not found" });

    const formatedUser = await user.toJSON();
    delete formatedUser.password;

    return res.status(200).json({ user: formatedUser });
  } catch (error) {
    return res.status(500).json({
      status: "INTERNAL SERVER ERROR",
      msg: "Unknown error while trying to find user.",
    });
  }
};

module.exports = { login, me };
