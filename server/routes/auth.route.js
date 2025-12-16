const { login, me } = require("../controllers/auth.controller")

const router = require("express").Router()

router.post("/login", login)
router.get("/me", me)

module.exports = router