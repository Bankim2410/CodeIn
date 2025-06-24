import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import redis from '../utils/redisClient.js';
import nodemailer from 'nodemailer';

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

const sendOtpEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Contest Platform" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Your OTP Code',
    html: `<p>Your OTP code is: <strong>${otp}</strong></p>`,
  });
};

// -------------------- 🟢 Send OTP --------------------
export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: 'User already exists' });

    const otp = generateOtp();
    await redis.set(`otp:${email}`, otp, 'EX', 300); // expires in 5 mins

    await sendOtpEmail(email, otp);
    res.status(200).json({ message: 'OTP sent to email' });
    console.log(`OTP sent to ${email}: ${otp}`); // For dev only, remove in prod
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
};

// -------------------- 🟢 Verify OTP + Register --------------------
export const verifyOtpAndRegister = async (req, res) => {
  try {
    const { name, username, email, password, confirmPassword, role, otp } = req.body;
    console.log(`Received OTP for ${email}: ${otp}`); // For dev only, remove in prod
    if (!name || !email || !password || !confirmPassword || !role || !otp || !username)
      return res.status(400).json({ message: 'All fields are required' });

    const storedOtp = await redis.get(`otp:${email}`);
    if (!storedOtp || storedOtp !== otp)
      return res.status(400).json({ message: 'Invalid or expired OTP' });

    if (password !== confirmPassword)
      return res.status(400).json({ message: 'Passwords do not match' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, username, email, password: hashedPassword, role });

    await redis.del(`otp:${email}`); // delete OTP after use

    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: { id: newUser._id, username: newUser.username, name: newUser.name, role: newUser.role },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // ✅ Send the token and user back to frontend
    return res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        username: user.username,
      },
    });

  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId; // 👈 Make sure this line exists
    console.log("hello"); // For debugging
    console.log("Decoded token:", req.userId); // For debugging
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

export function protect(req, res, next) {
  if (!req.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

export function authorize(role) {
  return (req, res, next) => {
    if (role!=req.user.role) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
}