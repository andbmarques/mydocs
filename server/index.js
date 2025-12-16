const { configDB } = require("./db");
const app = require("./server");

require("dotenv").config({ quiet: true });

const port = process.env.PORT || 4000;

try {
  configDB();
} catch (error) {
  console.log(error)
}

app.listen(port, () => {
  console.log("[INFO] Server running on port:", port);
});
