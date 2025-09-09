import authModel from "../models/authModel.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

class AuthController {
  static userRegistration = async (req, res) => {
    const { username, email, password } = req.body;
    try {
      if (username && email && password) {
        const isUser = await authModel.findOne({ email: email });
        if (!isUser) {
          //password hashing
          const genSalt = await bcryptjs.genSalt(10);
          const hashedPassword = await bcryptjs.hash(password, genSalt);

          //save s user
          const newUser = new authModel({
            username,
            email,
            password: hashedPassword,
          });

          const savedUser = await newUser.save();
          if (savedUser) {
            return res
              .status(200)
              .json({ message: "user registered successfully" });
          } else {
          }
        } else {
          return res.status(400).json({ message: "email is already exists" });
        }
      } else {
        return res.status(400).json({ message: "all fields are required" });
      }
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };
  static userLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
      if (email && password) {
        const isEmail = await authModel.findOne({ email: email });
        if (isEmail) {
          const isPasswordMatch = await bcryptjs.compare(
            password,
            isEmail.password
          );
          if (isPasswordMatch) {
            // generate token
            const token = jwt.sign(
              { userID: isEmail._id },
              process.env.JWT_SECRET, // from .env
              { expiresIn: process.env.JWT_EXPIRES_IN }
            );

            return res.status(200).json({
              message: "Login Successfully",
              token,
              user: {
                id: isEmail._id,
                username: isEmail.username,
                email: isEmail.email,
              },
            });
          } else {
            return res.status(400).json({ message: "wrong credentials" });
          }
        } else {
          return res.status(400).json({ message: "email id not found" });
        }
      } else {
        return res.status(400).json({ message: "all fields are required" });
      }
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };
}

export default AuthController;
