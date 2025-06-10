import express from 'express';
import {User} from '../models/User.js';
import { login, sendOtp, verifyOtpAndRegister, verifyToken} from '../controllers/authController.js';

const router = express.Router();

router.post('/login', login);
router.post('/send-otp', sendOtp);
router.post('/verify-and-register', verifyOtpAndRegister);
router.get("/me", verifyToken, async (req, res) => {
  try {
    console.log("hello from me");
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
