const followModel = require("../model/follow.model");
const userModel = require("../model/user.model");

async function followUserController(req, res) {
  const followerUsername = req.user.username;
  const followeeUsername = req.params.username;

  // you cannot follow yourself
  if (followerUsername == followeeUsername) {
    return res.status(400).json({
      message: "you cannot follow yourself",
    });
  }

  //following same account multiples times
  const isAlreadyFollowing = await followModel.findOne({
    follower: followerUsername,
    followee: followeeUsername,
  });

  if (isAlreadyFollowing) {
    return res.status(200).json({
      message: "you are already following the user",
    });
  }

  //username is exists or not
  const userExists = await userModel.findOne({
    username: followeeUsername,
  });

  if (!userExists) {
    res.status(400).json({
      message: "user doesnot exists",
    });
  }

  const followRecord = await followModel.create({
    follower: followerUsername,
    followee: followeeUsername,
    
  });

  res.status(201).json({
    message: `you are request sent to ${followeeUsername}`,
    follow: followRecord,
  });
}

// those who all requestd for user whose statuse is pending
async function getPendingRequests(req, res) {
  const requests = await followModel.find({
    followee: req.user.username,
    status: "pending",
  });

  res.json({
    requests,
  });
}


//@route /api/users/follow/accept/:username
//@description accept specific request by username 
async function updateFollowRequestStatus(req, res) {
  try {
    const currentUser = req.user.username;

    // person who sent request
    const requesterUsername = req.params.username;

    // accepted or rejected
    const { status } = req.body;

    // validation
    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "status must be accepted or rejected",
      });
    }

    // find and update request
    const updatedRequest = await followModel.findOneAndUpdate(
      {
        follower: requesterUsername,
        followee: currentUser,
        status: "pending",
      },
      {
        status,
      },
      {
        new: true,
      }
    );

    // request not found
    if (!updatedRequest) {
      return res.status(404).json({
        message: "follow request not found",
      });
    }

    return res.status(200).json({
      message: `follow request ${status}`,
      follow: updatedRequest,
    });

  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
}



//unfollow specific account by sending username 
async function unfollowUserController(req, res) {
  const followerUsername = req.user.username;
  const followeeUsername = req.params.username;

  const isUserFollowing = await followModel.findOne({
    follower: followerUsername,
    followee: followeeUsername,
  });

  if (!isUserFollowing) {
    return res.status(201).json({
      message: `you are not following ${followeeUsername}`,
    });
  }



  await followModel.findByIdAndDelete(isUserFollowing._id);
  return res.status(201).json({
    message: `you have unfollowed  ${followeeUsername}`,
  });
}

module.exports = {
  followUserController,
  unfollowUserController,
  getPendingRequests,
  updateFollowRequestStatus
};
