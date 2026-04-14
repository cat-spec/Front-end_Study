const express = require('express')
const router = express.Router() 

// import db from '../mysql'
const db=require('../mysql')

const articalSQL="select * from course"
router.get('/artinfo',(req,res)=>{
    // db.query(articalSQL,(err,results)=>{
    //     if(err){
    //         console.log(err)
    //     }
    //     else{
    //         res.send({
    //             code:200,
    //             msg:'获取成功',
    //             data:results
    //         })
    //     }
    // })
})

module.exports=router
