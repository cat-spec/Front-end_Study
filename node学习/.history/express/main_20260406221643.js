const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.send('hello express')
    res.write('hello express')
    res.end('hello express')
})

app.listen(3000, () => {
    console.log('server is running at http://localhost:3000')
})
