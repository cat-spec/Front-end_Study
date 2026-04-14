const express = require('express')
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:false}))

//解决跨域问题
const cors=require('cors')
app.use(cors())

//托管静态资源
app.use('/public',express.static('./public'))

//数据库连接池
const db = require('./mysql')

const userRouter=require('./user')
app.use('/user',userRouter)

app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    // express-jwt 验证失败时抛出的错误
    return res.status(401).json({ error: '无效的 token 或未提供 Authorization 头', details: err.message });
  }
  res.status(500).json({ error: '服务器内部错误' });
});

//中间件定义
app.use((req,res,next)=>{
    console.log('hello express')
    next()
})

//req是请求对象，res是响应对象
app.get('/', (req, res) => {
    // let data={s_id:1001,s_name:'历史',s_brith:18,s_sex:'男'}
const studentSQL="delete from student where s_id=1001"
db.query(studentSQL,(err,results)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log(results)
    }
})
    res.send(data)
    // res.write('hello express')
    // res.end('')
})

app.listen(3000, () => {
    console.log('server is running at http://localhost:3000')
})
