const express = require('express'); // simple express to create the apis
const router = express.Router(); // this makes to use the api created in the routes 
const multer = require('multer'); // this enable to read the data from frontend in case of files 
const uploadFile = require('../services/storage.service');
const songModel = require('../models/songs.model')
 
const upload = multer({storage:multer.memoryStorage()}) // this statement enable to store the data temporary for some time on primary memory ram 

router.post('/songs',upload.single("audio"),async (req,res)=>{
    const filedata = await  uploadFile(req.file)
    console.log(filedata)
    const song = await songModel.create({
        title : req.body.title,
        artist : req.body.artist,
        audio : filedata.url,
        mood : req.body.mood
    })
    res.status(201).json({
        message:"song created successfully ",
        song : song 
    })
})

router.get('/songs',async (req,res)=>{
    const {mood} = req.query
    const songs =  await songModel.find({
        mood : mood
    })
    res.status(200).json({
        message : "songs feteched successfully",
        song : songs
    })
})




module.exports = router

