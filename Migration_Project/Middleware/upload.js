const multer = require("multer")


const storage=multer.diskStorage({
    destination:function(req,file,cb){
        if(file.originalname.split('.').pop()==='jfif'){
            cb(null,'./upload/image')
        }else{
            cb(null,'./upload/document')
        }
    },
    filename:function(req,file,cp){
        const fileName=`${Date.now()+file.originalname}`
        cp(null,fileName)
    }
})

const limit={
       fileSize:1024*1024*5
}

const upload=multer({
    storage,
    limits:limit
})

module.exports=upload;
