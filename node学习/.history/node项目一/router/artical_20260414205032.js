const express = require('express')
const router = express.Router()
// const multer=require('multer')
const path=require('path')
const fs=require('fs')

// import db from '../mysql'
const db=require('../mysql')

const articalSQL="select * from course limit 0,10"
router.get('/artinfo',(req,res)=>{
    db.query(articalSQL,(err,results)=>{
        if(err){
            console.log(err)
        }
        else{
            res.send({
                code:200,
                msg:'获取成功',
                data:results
            })
        }
    })
})

router.post('/upload',(req,res)=>{
    console.log(req.file)
    res.send({
        code:200,
        msg:'上传成功',
        data:req.file
    })
})


module.exports=router
