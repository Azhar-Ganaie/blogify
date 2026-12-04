require("dotenv").config();

const express = require("express");
const path = require("path");
const { handelConnectionWithDatabase } = require("./connection");
const cookieParser = require("cookie-parser");
const {
  checkForAuthenticationCookie,
  restrectedToLoggedInUsersOnly,
} = require("./middlewares/auth");
const Blog = require("./models/blog");
// routers

const userRouter = require("./routes/user");
const blogRouter = require("./routes/blog");

// variables

const app = express();
const PORT = process.env.PORT || 3000;
const databaseUrl = process.env.MONGO_URL;

// connecting database

handelConnectionWithDatabase(databaseUrl)
  .then(() => {
    console.log("Connected with DB");
  })
  .catch((err) => {
    console.log("Error", err);
  });

// view engine

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// encoders

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));

// application

app.get("/", async (req, res) => {
  const allBlogs = await Blog.find();
  return res.render("homepage", {
    user: req.user,
    Blogs: allBlogs,
  });
});
app.use("/user", userRouter);
app.use("/blog", restrectedToLoggedInUsersOnly, blogRouter);

app.listen(PORT, () => {
  console.log("Server Started on port : ", PORT);
});
