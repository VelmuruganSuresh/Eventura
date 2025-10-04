const mongoose = require("mongoose");
const User = require("../modals/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const signup = async (req, res) => {
  try {
    const { userName, userEmail, password, role } = req.body;
    const userExistingCheck = await User.findOne({
      $or: [{ userName }, { userEmail }],
    });
    if (userExistingCheck) {
      return res.status(400).json({
        message: "Username or email already exists.Please Login",
        success: false,
      });
    }
    //hash password;
    const hashPass = await bcrypt.hash(password, 10);
    const newUser = new User({
      userName,
      userEmail,
      password: hashPass,
      role: role || "student",
    });
    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      success: true,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      message: "Server error during registration",
      success: false,
    });
  }
};

const login = async (req, res) => {
  try {
    const { userEmail, password } = req.body;
    const userAlreadyExist = await User.findOne({ userEmail });
    if (!userAlreadyExist) {
      return res.status(404).json({
        message: "user is not found.Please register first",
      });
    }
    const isPassword = await bcrypt.compare(
      password,
      userAlreadyExist.password
    );
    if (!isPassword) {
      return res.status(401).json({
        message: "Password is wrong",
        success: false,
      });
    }

    const accessToken = jwt.sign(
      {
        userEmail: userAlreadyExist.userEmail,
        role: userAlreadyExist.role,
      },
      process.env.JWT_SECRET_CODE,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      message: "login successful",
      success: true,
      accessToken,
    });
  } catch (e) {
    return res.status(500).json({
      message: "login failed",
    });
  }
};

module.exports = { signup, login };
