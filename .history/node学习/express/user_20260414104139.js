//路由模块化
const express = require('express')
const router = express.Router()

//
const jwt=require('jsonwebtoken')
const {expressjwt}=require('express-jwt')
const secret='123456'

router.use(expressjwt({
  secret: secret,
  algorithms: ['HS256'],
//   requestProperty:'user'
}).unless({ path: ['/user/login'] }));


router.post('/login',(req,res)=>{
    console.log(req.body)
    let user=req.body.user
    let password=req.body.password
    res.send({
        code:200,
        msg:'登录成功',
        token:jwt.sign({user,password},secret,{expiresIn:'1h'}),
        })
    // res.send('登录成功')
})

router.get('/info',(req,res)=>{
    console.log(req.user)
    // res.send("获取用户信息")
    res.send({
        code:200,
        msg:'获取用户成功',
        data:req.user
    })
})


module.exports=router
