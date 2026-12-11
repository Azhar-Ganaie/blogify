const User = require("../models/user");
const { createUserToken, validateToken } = require("../services/auth");

async function handelUserSignup(req, res) {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    return res.render("signup", {
      msg: "Please fill all the given fields.",
    });
  }
  if (password.length < 8) {
    return res.render("signup", {
      msg: "Password must be 8 characters or more",
    });
  }
  const user = await User.findOne({ email });
  if (user) {
    return res.render("signup", {
      msg: "User already exist with the given email ! Please Login ...",
    });
  }
  const newUser = await User.create({
    fullName,
    email,
    password,
    profileImage: `/images/${req.file.filename}`,
  });
  const token = createUserToken(newUser);
  return res.cookie("token", token).redirect("/");
}

async function handelUserLogin(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.render("login", {
      msg: "User dose'nt exist ! please Signup first.",
    });
  }

  const matched = await User.matchPassword(user, password);
  if (!matched) {
    return res.render("login", {
      msg: "The password you entered is Wrong !",
    });
  }
  const token = createUserToken(user);
  return res.cookie("token", token).redirect("/");
}

module.exports = { handelUserSignup, handelUserLogin };
