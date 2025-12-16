const { DataTypes } = require("sequelize");
const { db } = require("../db.js");
const bcrypt = require("bcrypt");
const FileModel = require("./File.model.js");

const UserModel = db.define("Users", {
  id: {
    primaryKey: true,
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

UserModel.beforeCreate((user, options) => {
  return bcrypt.hash(user.password, 10)
  .then(hash => user.password = hash)
  .catch(err => console.log(err))
})

module.exports = UserModel;