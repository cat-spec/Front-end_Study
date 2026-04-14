const express = require('express')
const router = express.Router() 


router.get('/artinfo',(req,res)=>{
    res.send('hello express')
})

module.exports=router
