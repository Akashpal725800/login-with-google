const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
//const User = require("../models/User");
const User= require('../models/User.js')

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.googleLogin = async (req, res) => {
  const { token } = req.body;

  try {
    // Verify Google token
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const { name, email, picture } = ticket.getPayload();

    // Find or create user
    let user = await User.findOne({ email });
    if (!user) user = await User.create({ name, email, picture });

    // Create JWT token
    const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({ success: true, token: jwtToken, user });
  } catch (err) {
    console.error(err);
    res.status(401).json({ success: false, message: "Invalid Google Token" });
  }

};
