import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
  },
  category: { type: String, required: true },
  description: {
    type: String,
  },

  thumbnail: {
    type: String,
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
  },
});

const blogModel = mongoose.model("blogs", blogSchema);

export default blogModel;
