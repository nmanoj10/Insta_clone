const express = require("express");
const postController = require("../controllers/post.controller");


const postRouter = express.Router();
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const identifyUser = require("../middlewares/auth.middleware");
const likeModel = require("../model/like.model");

//@route /api/posts [protected ] => who having token they can access {imageurl , caption} -> req,=.body

postRouter.post(
  "/",
  upload.single("image"),
  identifyUser,
  postController.createPostController,
);

//  http://localhost:3000/api/posts/
postRouter.get("/", identifyUser, postController.getPostController);

// get /api/post/details/:postid
// returns an specific post with id also check whether the post belong to that user  that req came from
postRouter.get(
  "/details/:postId",
  identifyUser,
  postController.getPostDetailsController,
);


//@route post /api/posts/like/:postid
//@description like a post with id provided in  the req.params

postRouter.post("/like/:postId",identifyUser,postController.likePostController)


module.exports = postRouter;
