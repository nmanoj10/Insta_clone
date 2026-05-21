const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type : String,
        unique : [true,"username already exists"],
        required : true
    },
    email :{
        type : String,
        unique : [true,"email already exists"],
        required : [true,"email is required"]
    },
    password :{
        type : String,
        required : [true,"password is required"]
    },
    bio : String,
    profileImage :{
        type : String,
        default : "https://ik.imagekit.io/14ts2did3/default%20user.jpg"
    }

})


const userModel = mongoose.model("users",userSchema);

module.exports=userModel