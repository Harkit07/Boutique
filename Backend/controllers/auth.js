const User = require("../models/user.js");
const userService = require("../services/user.js");
const BlacklistToken = require("../models/blacklistToken.js");
const { validationResult } = require("express-validator");
const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const MAX_OTP_ATTEMPTS = 5;
const OTP_TTL = 5 * 60 * 1000;
const OTP_COOLDOWN = 60 * 1000;

module.exports.signupUser = async (req, res) => {
  const { fullname, email, password } = req.body;

  // Check if user already exists (unique index also ensures this)
  const isUserAlreadyExist = await User.findOne({ email });
  if (isUserAlreadyExist) {
    return res.status(400).json({ message: "User already exists" });
  }

  // Hash password
  const hashedPassword = await User.hashPassword(password);

  // Create user
  const user = await userService.createUser({
    firstname: fullname.firstname,
    lastname: fullname.lastname || "",
    email,
    password: hashedPassword,
  });

  const token = user.generateAuthToken();

  // Send token in cookie
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    maxAge: 24 * 60 * 60 * 1000, // 24 Hours
  });

  res.status(200).json({ token, user });
};

module.exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Find user including password
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // Check password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // Generate token
  const token = user.generateAuthToken();

  // Set secure cookie
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    maxAge: 24 * 60 * 60 * 1000, // 24 Hours
  });

  res.status(200).json({ token, user });
};

module.exports.logoutUser = async (req, res) => {
  // Get token from cookie or authorization header
  const token =
    req.cookies?.token ||
    (req.headers.authorization
      ? req.headers.authorization.split(" ")[1]
      : null);

  // Clear cookie
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
  });

  // Add token to blacklist if it exists
  if (token) {
    await BlacklistToken.updateOne(
      { token },
      { $setOnInsert: { token } },
      { upsert: true },
    );
  }

  res.status(200).json({ message: "Logged out" });
};

module.exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  // One code per minute per account
  if (user.otpExpire && user.otpExpire - Date.now() > OTP_TTL - OTP_COOLDOWN) {
    return res
      .status(429)
      .json({ message: "Please wait a minute before requesting a new OTP" });
  }

  // Generate 6-digit OTP with a secure random source
  const otp = crypto.randomInt(100000, 1000000).toString();

  // Hash OTP before storing
  const hashedOTP = await bcrypt.hash(otp, 10);

  user.resetOTP = hashedOTP;
  user.otpExpire = Date.now() + OTP_TTL; // 5 minutes
  user.otpAttempts = 0;
  await user.save();

  // Send email with plain OTP
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset OTP",
      text: `Your OTP is ${otp}. It will expire in 5 minutes.`,
    });
    res.status(201).json({ message: "OTP sent to email" });
  } catch (emailError) {
    console.error("Email sending failed:", emailError);
    // Clean up OTP from database to avoid stale entries
    user.resetOTP = undefined;
    user.otpExpire = undefined;
    await user.save();
    res
      .status(500)
      .json({ message: "Failed to send OTP email. Please try again later." });
  }
};

module.exports.resetPassword = async (req, res) => {
  const { email, otp, password } = req.body;

  // Count the attempt in the same query, so parallel guesses can't skip the cap
  const user = await User.findOneAndUpdate(
    {
      email,
      resetOTP: { $exists: true },
      otpExpire: { $gt: new Date() },
      otpAttempts: { $not: { $gte: MAX_OTP_ATTEMPTS } },
    },
    { $inc: { otpAttempts: 1 } },
    { returnDocument: "after" },
  );

  // Covers: no such user, no OTP requested, expired, or too many attempts
  if (!user) {
    return res
      .status(400)
      .json({ message: "Invalid or expired OTP. Request a new one." });
  }

  const isOTPValid = await bcrypt.compare(String(otp), user.resetOTP);
  if (!isOTPValid) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  // Hash new password
  const hashedPassword = await User.hashPassword(password);
  user.password = hashedPassword;
  user.resetOTP = undefined;
  user.otpExpire = undefined;

  await user.save();

  // Generate new token (optional: automatically log in the user after reset)
  const token = user.generateAuthToken();

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({ message: "Password reset successful", user, token });
};
