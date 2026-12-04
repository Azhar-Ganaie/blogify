const { Schema, model } = require("mongoose");

const commentSchema = new Schema(
  {
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "users",
    },
    commentBody: {
      type: String,
      required: true,
    },
    blogId: {
      type: Schema.Types.ObjectId,
      ref: "blogs",
    },
  },
  { timestamps: true },
);

const Comment = model("comments", commentSchema);

module.exports = Comment;
