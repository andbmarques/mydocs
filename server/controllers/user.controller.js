const UserModel = require("../models/User.model");

const findId = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id)
      return res.status(400).json({ status: "BAD REQUEST", msg: "Missing id" });

    const user = await UserModel.findByPk(id);

    if (!user)
      return res
        .status(404)
        .json({ status: "NOT FOUND", msg: "User not found" });

    const userWithoutpass = user.toJSON()
    delete userWithoutpass.password

    return res
      .status(200)
      .json({ status: "OK", msg: "User successfully found.", user: userWithoutpass });
  } catch (error) {
    return res.status(500).json({
      status: "INTERNAL SERVER ERROR",
      msg: "Unknown error while trying to find user.",
    });
  }
};

const createUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res
        .status(400)
        .json({ status: "BAD REQUEST", msg: "Missing username or password" });

    const user = await UserModel.create({
      username: username,
      password: password
    });

    try {
      await user.save();
    } catch (error) {
      return res.status(500).json({
        status: "INTERNAL SERVER ERROR",
        msg: "Error saving new user.",
      });
    }

    return res
      .status(200)
      .json({ status: "OK", msg: "User successfully created.", id: user.id });
  } catch (error) {
    return res.status(500).json({
      status: "INTERNAL SERVER ERROR",
      msg: "Unknown error while trying to create a new user.",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, password } = req.body;

    if (!username && !password)
      return res.status(400).json({
        status: "BAD REQUEST",
        msg: "At least one field (username, password) must be entered",
      });

    if (!id)
      return res.status(400).json({ status: "BAD REQUEST", msg: "Missing id" });

    const user = await UserModel.findByPk(id);

    if (!user)
      return res
        .status(404)
        .json({ status: "NOT FOUND", msg: "User not found" });

    user.username = username || user.username;
    user.password = password || user.password;

    try {
      await user.save();
    } catch (error) {
      return res.status(500).json({
        status: "INTERNAL SERVER ERROR",
        msg: "Error updating user.",
      });
    }

    return res
      .status(200)
      .json({ status: "OK", msg: "User successfully updated.", id: user.id });
  } catch (error) {
    return res.status(500).json({
      status: "INTERNAL SERVER ERROR",
      msg: "Unknown error while trying to create a new user.",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id)
      return res.status(400).json({ status: "BAD REQUEST", msg: "Missing id" });

    const user = await UserModel.findByPk(id);

    if (!user)
      return res
        .status(404)
        .json({ status: "NOT FOUND", msg: "User not found" });

    try {
      await user.destroy({
        where: {
          id: id,
        },
      });
    } catch (error) {
      return res.status(500).json({
        status: "INTERNAL SERVER ERROR",
        msg: "Error deleting user.",
      });
    }

    return res
      .status(200)
      .json({ status: "OK", msg: "User successfully deleted.", id: user.id });
  } catch (error) {
    return res.status(500).json({
      status: "INTERNAL SERVER ERROR",
      msg: "Unknown error while trying to create a new user.",
    });
  }
};

module.exports = { findId, createUser, deleteUser, updateUser };
