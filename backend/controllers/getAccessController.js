import { User } from '../models/User.js';

export const organizerStatus = async (req, res) => {
      try {
        const { organizerId } = req.params;

        const request = await User.findById(organizerId);

        if (!request) {
        return res.status(404).json({ message: "No request found" });
        }

        res.status(200).json({ status: request.status });
    } catch (err) {
        console.error("❌ Error in getAccessStatus:", err.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const requestSend = async (req, res) => {
  try {
    // Assuming verifyToken middleware already attached user info to req.user
    const userId = req.user._id || req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Prevent re-request if already pending, approved, or rejected
    if (["pending", "approved", "rejected"].includes(user.status)) {
      return res.status(400).json({ message: `Access already ${user.status}` });
    }

    user.status = "pending";
    await user.save();

    return res.status(200).json({ message: "Access request submitted successfully" });
  } catch (err) {
    console.error("❌ Error in handleRequestAccess:", err.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};