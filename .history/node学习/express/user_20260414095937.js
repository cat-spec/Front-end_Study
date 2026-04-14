//路由模块化
const express = require('express')
const router = express.Router()

//
const jwt=require('jsonwebtoken')
const expressjwt=require('express-jwt')
const secret='123456'

router.post('/login',(req,res)=>{
    console.log(req.body)
    let user=req.body.user
    let password=req.body.password
    res.send({
        code:200,
        msg:'登录成功',
        token:jwt.sign({user,password},secret,{expiresIn:'1h'}),
        retoke:expressjwt({secret})
        })
    // res.send('登录成功')
})

module.exports=router
