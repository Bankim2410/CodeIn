import jwt from "jsonwebtoken";
import { sendOtpEmail } from "../utils/mailer.js";

const otpStore = new Map(); // For demo; use Redis/db in real apps

export const sendOtp = async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  try {
    await sendOtpEmail(email, otp);
    otpStore.set(email, otp);
    res.status(200).json({ message: "OTP sent", otp }); // ⚠️ send otp only for dev
  } catch (err) {
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

export const verifyOtpAndRegister = (req, res) => {
  const { name, email, password, confirmPassword, role, otp } = req.body;

  if (!otpStore.has(email) || otpStore.get(email) !== otp) {
    return res.status(400).json({ message: "Invalid or expired OTP" });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  // ⚠️ Here you'd normally save user to DB
  const user = { name, email, role };

  const token = jwt.sign(user, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  otpStore.delete(email);
  res.status(200).json({ message: "User created", token });
};
