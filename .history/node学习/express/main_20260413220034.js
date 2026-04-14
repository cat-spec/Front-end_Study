const express = require('express')
const app = express()

//解决跨域问题
const cors=require('cors')
app.use(cors())

//托管静态资源
app.use('/public',express.static('./public'))

//数据库连接池
const db = require('./mysql')



//中间件定义
app.use((req,res,next)=>{
    console.log('hello express')
    next()
})

//req是请求对象，res是响应对象
app.get('/', (req, res) => {
    let data={s_id:1001,s_name:'张三',s_brith:18,s_sex:'男'}
const studentSQL="update student set s_name=? where s_id=1001"
db.query(studentSQL,data,(err,results)=>{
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
