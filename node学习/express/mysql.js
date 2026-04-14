//数据库模块化
const mysql = require('mysql')
const pool = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'1234',
    database:'test'
})
module.exports=pool