const postModel = require("../model/post.model");
const likeModel = require("../model/like.model")
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");



const imageKit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function createPostController(req, res) {
  console.log(req.body, req.file); // req..file buffer photo memory

  
  const file = await imageKit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "cohort-2-insta-clone",
  });

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: req.user.id,
  });

  res.status(201).json({
    message: "post created successfully",
    post,
  });
}

async function getPostController(req, res) {
 
  const userId = req.user.id

  const posts = await postModel.find({
    user: userId,
  });

  if (posts) {
    res.status(200).json({
      message: "posts fetched successfully",
      posts,
    });
  }
}

async function getPostDetailsController(req, res) {
  const token = req.cookies.token;



  const userId = req.user.id
  const postId = req.params.postId

  const post = await postModel.findById(postId)

  if(!post)
  {
    res.status(404).json({
      message : "post not found "
    })
  }

const isValidUser = post.user.equals(userId) // when u compare two objectid there is another method

if(!isValidUser)
{
  res.status(403).json({
    message : "forbidden content"
  })
}

return res.status(200).json({
  message : "post fetched successfully"
})

}



async function likePostController(req,res)
{
  const username = req.user.username // middel ware
  const postId = req.params.postId

  const post = await postModel.findById(postId)

  if(!post)
  {
    return res.status(404).json({
      message : "post not found "
    })
  }


  const like = await likeModel.create({
    post : postId,
    user : username
  })

  return res.status(200).json({
    message : "post liked successfully"
  })

}


module.exports = {
  createPostController,
  getPostController,
  getPostDetailsController,
  likePostController
};
