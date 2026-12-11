const JWT = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;

const createUserToken = (user) => {
  const payload = {
    _id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    profileImage: user.profileImage,
  };
  const token = JWT.sign(payload, secret);
  return token;
};

const validateToken = (token) => {
  const payload = JWT.verify(token, secret);
  return payload;
};

module.exports = { createUserToken, validateToken };
