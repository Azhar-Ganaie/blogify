const { Router } = require("express");
const router = Router();
const { handelCreatingBlog } = require("../controllers/blog");
const multer = require("multer");
const path = require("path");
const Blog = require("../models/blog");
const Comment = require("../models/comments");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads/`));
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()} - ${file.originalname}`);
  },
});
const upload = multer({ storage: storage });

router.get("/add-new", (req, res) => {
  return res.render("addBlog", {
    user: req.user,
  });
});
router.post("/add-new", upload.single("coverImage"), handelCreatingBlog);

router.get("/:id", async (req, res) => {
  const blogId = req.params.id;
  const blog = await Blog.findById(blogId).populate("createdBy");
  const allComments = await Comment.find({ blogId }).populate("createdBy");
  return res.render("blogPage", {
    user: req.user,
    blog: blog,
    allComments,
  });
});

router.post("/:id", async (req, res) => {
  const blogId = req.params.id;
  await Comment.create({
    createdBy: req.user._id,
    commentBody: req.body.comment,
    blogId: blogId,
  });
  return res.redirect(`/blog/${blogId}`);
});

router.get("/user/:userId", async (req, res) => {
  const userBlogs = await Blog.find({ createdBy: req.user._id });
  return res.render("userBlogs", {
    user: req.user,
    userBlogs,
  });
});

router.post("/delete/:blogId", async (req, res) => {
  const blogId = req.params.blogId;
  await Blog.findByIdAndDelete(blogId);
  return res.status(200).redirect(`/blog/user/${req.user._id}`);
});

module.exports = router;
