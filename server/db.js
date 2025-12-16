const { Sequelize } = require("sequelize");

if (process.env.NODE_ENV === "test"){
  require("dotenv").config({ quiet: true, path: ".env.test" });
} else {
  require("dotenv").config({ quiet: true });
}

const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME } = process.env;

const db = new Sequelize(
  `mariadb://${DB_USER}:${DB_PASS}@${DB_HOST}:${DB_PORT}/${DB_NAME}`,
  { logging: false }
);

const configDB = async () => {
  try {
    await db.authenticate();
    console.log("[INFO] DB Connected");
  } catch (error) {
    console.error("[ERROR] Error connecting to the DB");
  }
  try {
    await db.sync({ force: true })
    console.log("[INFO] DB Sync");
  } catch (error) {
    console.error("[ERROR] Error synchronizing to DB");
  } 
};

module.exports = { db, configDB };
