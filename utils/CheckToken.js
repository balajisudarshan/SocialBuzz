require('dotenv').config()
const jwt = require('jsonwebtoken')
const checkToken = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(400).json({ message: "You are not logged in. Please login again" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next(); 
  } catch (err) {
    return res.status(400).json({ message: "Please Login Again" });
    console.log(err)
  }
};
module.exports = checkToken