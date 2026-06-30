const authMiddleware = require("../middleware/authMiddleware");
const jwt = require("jsonwebtoken"); 
const express = require("express");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
console.log("auth.js loaded");

const router = express.Router();

router.post("/register", async (req, res) => {

  try {

    const { username, email, password } = req.body;

    const existingUser = await User.findOne({
      email
    });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists"
      });

    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({
      message: "Registration Successful"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});
router.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password"
      });
    }

const token = jwt.sign(
  {
    id: user._id
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "1d"
  }
);

res.status(200).json({
  message: "Login Successful",
  token
});

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});
router.get(
    "/dashboard",
    authMiddleware,
    (req, res) => {
        res.json({
            message: "Welcome to Dashboard",
            user: req.user
        });
    }
);

module.exports = router;
