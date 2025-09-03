const express = require("express");
const bcrypt = require('bcrypt'); 
const app = express();
const PORT = 4000;
const cors = require("cors");
const db = require('./db')

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())

app.get("/", cors(), async(req, res) =>{
    res.send("works")
})
app.listen(PORT, () => {
    console.log(`Listen at http://localhost:${PORT}`)
}) 
