const jwt = require("jsonwebtoken");
async function identifyUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).josn({
      message: "token not provided , unauthorised access",
    });
  }
  let decoded = null;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "user is not authorized",
    });
  }

  // req.user is added wehen request cames from router /api/post to identifyuser later to postcreatecontroller
  req.user = decoded
  next()//to inform to go to controller 

}


module.exports = identifyUser