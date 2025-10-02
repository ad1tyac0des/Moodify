const express = require("express")
const multer = require("multer")
const uploadFile = require("../service/storage.service")
const songModel = require("../models/song.model")

const router = express.Router()

const upload = multer({ storage: multer.memoryStorage() })

router.post("/songs", upload.single("audio"), async (req, res) => {

    // uploading upcoming file to ImageKit and getting its url in fileData variable
    const fileData = await uploadFile(req.file)

    const song = await songModel.create({
        title: req.body.title,
        artist: req.body.artist,
        mood: req.body.mood?.toLowerCase(),
        audio: fileData.url
    })

    res.status(201).json({
        message: "Song created successfully!",
        song
    })
})

router.get("/songs", async (req, res) => {
    let { mood }  = req.query;

    const songs = await songModel.find({
        mood
    })

    res.status(200).json({
        message: "Songs fetched successfully!",
        songs
    })
})


module.exports = router;