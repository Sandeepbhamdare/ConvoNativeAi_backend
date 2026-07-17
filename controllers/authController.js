const { User } = require("../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const userRegistration = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // if user already exists
    const existsUser = await User.findOne({ where: { email } });
    if (existsUser) {
      return res.status(400).json({ error: "User already exists." });
    }
    if (!username || username.trim().length < 3) {
      return res.status(442).json({ error: "provide valid username." });
    }
    if (!password || password.trim().length < 6) {
      return res.status(442).json({ error: "provide valid password." });
    }
    // encrypt password
    const hashedPassword = await bcrypt.hash(password, 12);

    //Create User
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    //Generate token
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        error: error.errors?.[0]?.message || "This field must be unique.",
      });
    }
    return res.status(500).json({ error: error.message });
  }
};

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    //fid the user
    const user = await User.findOne({ where: { email },
    attributes: ["id", "username", "email", "password"],
    });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    // check password
    const isCorrectPassword = await bcrypt.compare(password, user.password);
    if (!isCorrectPassword) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    //genrate token
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
         phone: user.phone
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { userRegistration, userLogin };
