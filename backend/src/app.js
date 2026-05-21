const express = require('express')
const cookieParser = require('cookie-parser')


const app = express()


//middleware
app.use(express.json())  //server cannot able to read req.body so we are using it will read data if its in only raw darta 
app.use(cookieParser())

// require routes 
const authRouter = require("./routes/auth.Route")
const postRouter = require('./routes/post.Route')
const userRouter = require("./routes/user.routes")


//using 0routes
app.use("/api/auth",authRouter)
app.use("/api/posts",postRouter)
app.use("/api/users",userRouter)

module.exports = app