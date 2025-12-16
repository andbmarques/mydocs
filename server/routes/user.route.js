const { findId, createUser, deleteUser, updateUser } = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware")

const router = require("express").Router();

router.get("/:id", findId);
router.post("/", createUser);
router.put("/:id", authMiddleware, updateUser)
router.delete("/:id", authMiddleware, deleteUser)

module.exports = router;
