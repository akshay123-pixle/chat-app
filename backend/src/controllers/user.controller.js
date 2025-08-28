import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";

export const SignUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({
        message: "Please provide the email,or password  or name",
        success: false,
      });
    }

    const existsUser = await User.find({ email });
    if (existsUser.length > 0) {
      return res.status(409).json({
        message:
          "User already exists in the system please try with different email",
        success: false,
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const userData = await User.create({
      name: name,
      email: email,
      password: hashPassword,
    });
    if (userData.length < 0) {
      return res.status(500).json({
        message: "error while registering the user in dn",
        success: false,
        error: userData,
      });
    }

    return res.status(201).json({
      message: "successfully registered the user in db",
      success: true,
      userData: userData,
    });
  } catch (error) {
    return res.status(500).json({
      message: "erro occured while SignUp",
      error: error,
      success: false,
    });
  }
};

export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide both email and password.",
        success: false,
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect password",
        success: false,
      });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Send refresh token as HttpOnly cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true, // set to true in production
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      message: "Login successful",
      success: true,
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Sign-in failed",
      success: false,
      error: error.message,
    });
  }
};

// controllers/auth.controller.js

export const logout = (req, res) => {
  // Clear the refresh token cookie
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true, // set to true in production with HTTPS
    sameSite: "Strict",
  });

  return res.status(200).json({
    message: "Logged out successfully",
    success: true,
  });
};

export const getUsers = async (req, res) => {
  try {
    const allUsers = await User.find();
    if (allUsers.length < 0) {
      return res.status(404).json({
        message: "No user found",
        success: true,
      });
    }

    return res.status(200).json({
      message: "Fetched users successfully",
      success: true,
      users: allUsers,
    });
  } catch (error) {
    return res.status(500).json({
      message: "erro occured while getting the users",
      error: error,
      success: false,
    });
  }
};

export const getUserwithisId = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Please provide user ID",
        success: false,
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found with this ID",
        success: false,
      });
    }

    // Optionally hide sensitive info
    const { password, ...safeUser } = user._doc;

    return res.status(200).json({
      message: "User fetched successfully",
      success: true,
      user: safeUser,
    });
  } catch (error) {
    console.error("Error in getUserWithId:", error);
    return res.status(500).json({
      message: "Error occurred while getting user by ID",
      error: error.message,
      success: false,
    });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      return res
        .status(401)
        .json({ message: "Refresh token not found", success: false });
    }

    const payload = verifyRefreshToken(token);

    const user = await User.findById(payload.id);
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }

    const newAccessToken = generateAccessToken(user);

    return res.status(200).json({
      message: "Access token refreshed",
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    return res.status(403).json({
      message: "Invalid refresh token",
      success: false,
    });
  }
};
