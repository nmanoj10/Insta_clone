const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");


async function registerController(req, res) {
  const { username, email, password, bio, profileImage } = req.body;

  // const isUserExistsByEmail = await userModel.findOne({ email });

  // if(isUserExistsByEmail)
  // {
  //     res.status(409).json({
  //         message:"user already exists with same email id"
  //     })
  // }

  // const isUserExistsByUsername = await userModel.findOne({email})

  // if(isUserExistsByUsername)
  // {
  //     res.status(409).json({
  //         message:"user already exists with same username "
  //     })
  // }

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExists) {
    return res.status(409).json({
      message:
        "user already exists" + " " +
        (isUserAlreadyExists.email === email
          ? "with same email id "
          : "with same username "),
    });
  }

  const hash = await bcrypt.hash(password, 10)

  const user = await userModel.create({
    username,
    email,
    bio,
    profileImage,
    password: hash,
  });

  const token = jwt.sign(
    {
      //user ka data honi chayie and data unique hona chaie
      id: user.id,
      username: user.username
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token)

  console.log(user);
  res.status(201).json({
    message: "user is successfully registered",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  })
}


async function loginController(req, res) {
  const { username, email, password } = req.body;

  //user login using username or email with password for login 
  const user = await userModel.findOne({
    $or: [
      {
        username: username
      },
      {
        email: email
      }
    ]
  })

  if (!user) {
    return res.status(409).json({
      message: "user not found"
    })
  }



  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "password invalid"
    })
  }


  const token = jwt.sign({
    id: user._id,
    username: user.username
  }, process.env.JWT_SECRET, { expiresIn: "1d" })



  res.cookie("token", token);

  res.status(200).json({
    message: "user registered successfully",
    user
  })
}


module.exports = {
  registerController,
  loginController
}