const express = require('express')
const app = express()

//解决跨域问题
const cors=require('cors')
app.use(cors())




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
