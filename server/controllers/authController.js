import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

// Register User
export const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      location,
      skillsTeach = [],
      skillsLearn = [],
    } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Password is hashed automatically by User model
    const user = await User.create({
      name,
      email,
      password,
      location,
      skillsTeach,
      skillsLearn,
    });

    res.status(201).json({
      success: true,
      message: "Registration successful",
      user,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      user,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get Logged-in User
export const getMe = async (req, res) => {
  res.json(req.user);
};