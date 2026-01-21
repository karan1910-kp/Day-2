const express  = require('express')

const app  = express()

app.get('/' ,(req , res) =>{
    res.send("Hello word")
})
app.get('/home' , (req , res)=>{
    res.send("hello Home ")
})

app.listen(3000)