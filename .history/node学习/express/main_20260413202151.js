const express = require('express')
const app = express()

//解决跨域问题
const cors=require('cors')
app.use(cors())

//托管静态资源
app.use('/public',express.static('./public'))

//数据库连接池
const db = require('./mysql')

db.query('select * from course',(err,results)=>{
    console.log(results)
})

//中间件定义
app.use((req,res,next)=>{
    console.log('hello express')
    next()
})

//req是请求对象，res是响应对象
app.get('/', (req, res) => {
    let name=req.query.name
    res.send(`{ "name":"${name}","age":18 }`)
    // res.write('hello express')
    // res.end('')
})

app.listen(3000, () => {
    console.log('server is running at http://localhost:3000')
})
