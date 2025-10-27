const express = require('express');
const multer = require('multer');   // multer is used for handling file uploads
const router = express.Router();
const uploadFile = require('../service/storage.service');  // hypothetical service to handle file uploads to cloud storage
const songModel =  require('../models/song.model');

const upload = multer({storage: multer.memoryStorage()});   // Store files in memory for simplicity

/*
    title
    artist
    audio (file)
*/

// Route to create a new song with audio upload to cloud storage
router.post('/songs', upload.single("audio"), async (req,res)=>{  // 'audio' is the field name for the file (written in form-data in Postman)

    console.log(req.body);  // The text fields: title, artist
    console.log(req.file);   // The uploaded audio file
    
    const fileData = await uploadFile(req.file);    // hypothetical function to upload file to cloud storage 
    console.log(fileData);  // contains info about the uploaded file, like URL

    const song = await songModel.create({
        title: req.body.title,
        artist: req.body.artist,
        audio: fileData.url,
        mood: req.body.mood
    })

    // Here, you would typically save the song details and file to your database/storage
    res.status(201).json({  // status 201 means created
        message: 'Song created successfully',
        song: song
    });
})

// Route to get all songs from the database to show in frontend
router.get('/songs', async (req,res)=>{
    const {mood} = req.query;

    const songs = await songModel.find({
        mood: mood
    })

    res.status(200).json({  // status 200 means OK
        message: 'Songs fetched successfully',
        songs
    });
})

module.exports = router;