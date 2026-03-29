import User from "../models/User.js";

export const adminOnly = async (req, res, next) => {
    try {
        const { userId } = req.auth();
        if (!userId) {
            return res.json({ success: false, message: "Not authenticated" });
        }
        const user = await User.findById(userId);
        if (!user || user.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied. Admins only." });
        }
        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
