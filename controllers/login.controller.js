import loginModel from "../models/login.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginEntry = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await loginModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        status: "failure",
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        status: "failure",
        message: "Invalid password"
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      status: "success",
      token
    });

  } catch (error) {
    return res.status(500).json({
      status: "failure",
      message: error.message
    });
  }
};
