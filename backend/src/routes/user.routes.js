const express = require("express")
const userController = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")

const userRouter = express.Router();

//post /api/users/follow/:userid  
//@description follow a user 
// @access private
userRouter.post("/follow/:username",identifyUser,userController.followUserController)




userRouter.get("/follow/requests",identifyUser,userController.getPendingRequests)


userRouter.put("/follow/request/:username",identifyUser,userController.updateFollowRequestStatus)



userRouter.post("/unfollow/:username",identifyUser,userController.unfollowUserController)



module.exports = userRouter