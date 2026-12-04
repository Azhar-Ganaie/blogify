const { Router } = require("express");
const router = Router();
const { handelUserSignup, handelUserLogin } = require("../controllers/user");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/images/`));
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()} - ${file.originalname}`);
  },
});
const upload = multer({ storage: storage });

// static routing =>

router.get("/signup", (req, res) => {
  return res.status(200).render("signup");
});

router.get("/login", (req, res) => {
  return res.status(200).render("login");
});

router.get("/logout", (req, res) => {
  return res.clearCookie("token").redirect("/");
});

// dynamic routing =>

router.post("/signup", upload.single("profileImage"), handelUserSignup);
router.post("/login", handelUserLogin);

module.exports = router;
