var ImageKit = require("imagekit");

var imagekit = new ImageKit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT
});

var mongoose = require('mongoose');


function uploadFile(file){
    return new Promise((resolve, reject) => {
        imagekit.upload({
            file:file.buffer,   // the file buffer from multer
            //fileName:Math.random().toString(36).substring(10),  // generate a random file name
            fileName:(new mongoose.Types.ObjectId()).toString(),  // generate a random file name using mongoose ObjectId
            folder:"cohort-audio"   // optional folder name in ImageKit
        },(error,result)=>{
            if(error){
                reject(error);
            }else{
             resolve(result);
            }
        })
    });
}

module.exports = uploadFile;