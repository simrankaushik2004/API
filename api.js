const express=require("express")
const app=express()
// const PORT=8000

app.get('/', (req, res) => {
    res.send('Hello, World!')
})

app.get('/blog', (req, res) => {
    res.send('Hello blog')
})
module.exports=app
