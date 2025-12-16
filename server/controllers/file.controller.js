const FileModel = require("../models/File.model")
const UserModel = require("../models/User.model")

const jwt = require("jsonwebtoken")

const uploadFile = async (req, res) => {
    let file = req.file

    const authorization = req.headers.authorization
    const token = authorization.split(" ")[1]
    const userId = await jwt.verify(token, process.env.JWT_SECRET).id

    if (!userId) return res.status(404).json({ status: "NOT FOUND", msg: "User ID Not found" })

    if (!file) return res.status(400).json({ status: "BAD REQUEST", msg: "Missing a file" })

    const storeFile = await FileModel.create({ file: file.buffer, mimeType: file.mimetype, originalName: file.originalname, userId: userId, size: file.size})

    try {
        await storeFile.save()
    } catch (error) {
        console.log(error)
        return res.status(500).json({ status: "INTERNAL SERVER ERROR", msg: "Error uploading file" })
    }

    res.status(200).json({ status: "OK", msg: "File saved successfully.", file: { id: storeFile.id, originalName: storeFile.originalName, base64: Buffer.from(storeFile.file).toString("base64") } })
}

const getAllFilesFromUser = async (req, res) => {
    const authorization = req.headers.authorization
    const token = authorization.split(" ")[1]
    const id = jwt.verify(token, process.env.JWT_SECRET).id

    if (!id) return res.status(404).json({ status: "NOT FOUND", msg: "User ID Not found" })

    const files = await FileModel.findAll({ where: { userId: id }, attributes: { exclude: ["userId"] } })
    const user = await UserModel.findByPk(id, { attributes: ["username", "id"] })

    if (!files) return res.status(404).json({ status: "NOT FOUND", msg: "Files Not found" })

    const formatedFiles = files.map(file => {
        const fileData = file.toJSON()
        return {
            ...fileData,
            file: fileData.file ? Buffer.from(fileData.file).toString('base64') : null,
            user: user
        }
    })

    return res.status(200).json(formatedFiles)
    
}

const getFile = async (req, res) => {
    const { id } = req.params

    if (!id) return res.status(400).json({ status: "BAD REQUEST", msg: "File ID is missing" })

    const file = await FileModel.findByPk(id)

    if (!file) return res.status(404).json({ status: "NOT FOUND", msg: "File not found" })
        
    file.file = Buffer.from(file.file).toString("base64")

    return res.status(200).json({ status: "OK", msg: "File found successfully.", file })
}

const deleteFile = async (req, res) => {
    const { id } = req.params

    if (!id) return res.status(400).json({ status: "BAD REQUEST", msg: "File ID is missing" })

    const file = await FileModel.findByPk(id)

    if (!file) return res.status(404).json({ status: "NOT FOUND", msg: "File not found" })

    await file.destroy()

    return res.status(200).json({ status: "OK", msg: "File successfully deleted." })
}

module.exports = { uploadFile, getAllFilesFromUser, getFile, deleteFile }