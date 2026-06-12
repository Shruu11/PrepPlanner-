const multer=require("multer")

const upload=multer({
    storage:multer.memoryStorage(),
    limits:{
        fileSizez:3*1024*1024 //3mb
    }
})