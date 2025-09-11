import blogModel from "../models/blogModel.js";

class BlogController {
  static getAllBlogs = async (req, res) => {
    try {
      const fetcchAllBlogs = await blogModel.find({ user: req.user._id });
      return res.status(200).json({ blogs: fetcchAllBlogs });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };
  static addNewBlogs = async (req, res) => {
    const { title, category, description } = req.body;
    try {
      if (title && category && description) {
        const addBlog = new blogModel({
          title: title,
          category: category,
          description: description,
          thumbnail: `upload/${req.file.filename}`,
          user: req.user._id,
        });
        const savedBlog = await addBlog.save();
        if (savedBlog) {
          return res.status(200).json({ message: "blog added successfully" });
        }
      } else {
        return res.status(400).json({ message: "all fields are required" });
      }
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };
  static getSingleBlog = async (req, res) => {
    const { id } = req.params;
    try {
      if (id) {
        const fetchBlogsByID = await blogModel.findById(id);
        return res.status(200).json({ fetchBlogsByID });
      } else {
        return res.status(400).json({ message: "invalid url" });
      }
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };
}

export default BlogController;
