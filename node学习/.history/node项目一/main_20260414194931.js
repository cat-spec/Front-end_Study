const express = require('express')
const app = express()

// 文章
routerart=require('./artical')
app.use('/artical',routerart)


listen(3000, () => {
    console.log('server is running at http://localhost:3000')
})
