const express = require('express')
const app = express()
const cors=require('cors')
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cors())


// 文章
// routerart=require('./artical')
// app.use('/artical',routerart)

// app.get('/',(req,res)=>{
//     res.send('hello express')
// })

app.listen(3000, () => {
    console.log('server is running at http://localhost:3000')
})
