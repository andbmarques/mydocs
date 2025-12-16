const { uploadFile, getAllFilesFromUser, deleteFile, getFile } = require("../controllers/file.controller")

const uploadMiddleware = require("../middlewares/upload.middleware")
const authMiddleware = require("../middlewares/auth.middleware")

const router = require("express").Router()

router.get("/", authMiddleware, getAllFilesFromUser)
router.get("/:id", authMiddleware, getFile)
router.post("/upload", authMiddleware, uploadMiddleware.single("file"), uploadFile)
router.delete("/:id", authMiddleware, deleteFile)

module.exports = router