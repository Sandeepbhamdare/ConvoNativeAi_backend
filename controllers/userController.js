const { User } = require("../models");

const getUserData = async (req, res) => {
  try {
    // const user =req.user
    if (!req.user) {
      return res.status(401).json({ error: "User not found" });
    }

    const { password, ...user } = req.user?.toJSON();
    return res.json({ msg: "User data fetched successfully", userData: user });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

const editProfile = async (req, res) => {
  try {
    const { username, email, phone } = req.body;
    const user = req.user;
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }
    if (email && email !== user.email) {
      const emailExits = await User.findOne({ where: { email } });
      if (emailExits) {
        return res
          .status(400)
          .json({ error: "Email already in use. Please try a different one." });
      }
    }

    if (username) user.username = username;
    if (email) user.email = email;
    if (phone) user.phone = phone;

    await user.save();
    return res.json({
      msg: "Profile updated successfully",
      userData: user,
    });
  } catch (error) {
    // console.log(error,"sdsdsdsdsd")
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { getUserData, editProfile };
