const Blog = require("../models/blog");

const handelCreatingBlog = async (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) {
    return res.render("addBlog", {
      user: req.user,
      msg: "fill all the given fields to create a blog.",
    });
  }
  const blog = await Blog.create({
    title,
    body,
    coverImageURL: `/uploads/${req.file.filename}`,
    createdBy: req.user._id,
  });
  return res.redirect(`/blog/${blog._id}`);
};

module.exports = { handelCreatingBlog };
