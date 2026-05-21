require('dotenv').config()//to use env variables this should be the first line
const app = require('./src/app')
const connectToDB = require('./src/config/database')

connectToDB()
app.listen(3000,()=>{
    console.log("server running on port 3000")
})