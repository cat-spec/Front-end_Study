const express = require('express')
const router = express.Router() 

const db=require('../mysql')

router.get('/artinfo',(req,res)=>{
    res.send('hello express')
})

module.exports=router
