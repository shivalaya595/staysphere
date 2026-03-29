import User from "../models/User.js";
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import Booking from "../models/Booking.js";

// POST /api/admin/verify-password
// Verifies the secret admin password and upgrades the caller's role to admin
export const verifyAdminPassword = async (req, res) => {
    try {
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({ success: false, message: "Password is required" });
        }

        const secret = process.env.ADMIN_SECRET_PASSWORD;
        if (!secret) {
            return res.status(500).json({ success: false, message: "Admin password not configured on server" });
        }

        // Simple but effective comparison
        const isMatch = password.length === secret.length && password === secret;

        if (!isMatch) {
            console.warn(`[ADMIN] Failed admin login attempt by user: ${req.user?._id} at ${new Date().toISOString()}`);
            return res.status(401).json({ success: false, message: "Incorrect admin password" });
        }

        // Elevate the user's role to admin
        await User.findByIdAndUpdate(req.user._id, { role: "admin" });
        console.log(`[ADMIN] User ${req.user._id} granted admin at ${new Date().toISOString()}`);

        res.json({ success: true, message: "Admin access granted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET /api/admin/dashboard
// export const getAdminDashboard = async (req, res) => {
//     try {
//         const totalUsers = await User.countDocuments();
//         const totalHotels = await Hotel.countDocuments();
//         const totalRooms = await Room.countDocuments();
//         const totalBookings = await Booking.countDocuments();

//         const revenueData = await Booking.aggregate([
//             { $match: { isPaid: true } },
//             {
//                 $group: {
//                     _id: null,
//                     totalRevenue: { $sum: "$totalPrice" },
//                     totalCommission: { $sum: "$commission" },
//                 }
//             }
//         ]);
//         const totalRevenue = revenueData[0]?.totalRevenue || 0;
//         const totalCommission = revenueData[0]?.totalCommission || 0;
//         const commissionRate = Number(process.env.COMMISSION_RATE) || 10;

//         // Monthly revenue for chart (last 6 months)
//         const sixMonthsAgo = new Date();
//         sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

//         const monthlyRevenue = await Booking.aggregate([
//             { $match: { isPaid: true, createdAt: { $gte: sixMonthsAgo } } },
//             {
//                 $group: {
//                     _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
//                     revenue: { $sum: "$totalPrice" },
//                     count: { $sum: 1 }
//                 }
//             },
//             { $sort: { "_id.year": 1, "_id.month": 1 } }
//         ]);

//         // Recent bookings
//         const recentBookings = await Booking.find()
//             .populate("user", "username email image")
//             .populate("hotel", "name city")
//             .populate("room", "roomType")
//             .sort({ createdAt: -1 })
//             .limit(5);

//         res.json({
//             success: true,
//             stats: { totalUsers, totalHotels, totalRooms, totalBookings, totalRevenue, totalCommission, commissionRate },
//             monthlyRevenue,
//             recentBookings
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message });
//     }
// };
export const getAdminDashboard = async (req, res) => {
    try {
        const { period } = req.query // all | today | week | month

        // Build date filter
        const now = new Date()
        let dateFrom = null
        if (period === 'today') {
            dateFrom = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        } else if (period === 'week') {
            dateFrom = new Date(now - 7 * 24 * 60 * 60 * 1000)
        } else if (period === 'month') {
            dateFrom = new Date(now - 30 * 24 * 60 * 60 * 1000)
        }
        const dateMatch = dateFrom ? { createdAt: { $gte: dateFrom } } : {}

        const totalUsers = await User.countDocuments(dateMatch)
        const totalHotels = await Hotel.countDocuments(dateMatch)
        const totalRooms = await Room.countDocuments(dateMatch)
        // const totalBookings = await Booking.countDocuments(dateMatch)
        const totalBookings = await Booking.countDocuments({ ...dateMatch, status: { $ne: 'cancelled' } })

        // const revenueData = await Booking.aggregate([
        //     { $match: { isPaid: true, ...dateMatch } },
        //     { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" }, totalCommission: { $sum: "$commission" } } }
        // ])
        const revenueData = await Booking.aggregate([
            { $match: { isPaid: true, status: { $ne: 'cancelled' }, ...dateMatch } },
            { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" }, totalCommission: { $sum: "$commission" } } }
        ])
        const totalRevenue = revenueData[0]?.totalRevenue || 0
        const totalCommission = revenueData[0]?.totalCommission || 0
        const commissionRate = Number(process.env.COMMISSION_RATE) || 10

        const sixMonthsAgo = new Date()
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)
        const monthlyRevenue = await Booking.aggregate([
            { $match: { isPaid: true, createdAt: { $gte: sixMonthsAgo } } },
            { $group: { _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } }, revenue: { $sum: "$totalPrice" }, count: { $sum: 1 } } },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ])

        const recentBookings = await Booking.find(dateMatch)
        // const recentBookings = await Booking.find({ ...dateMatch, status: { $ne: 'cancelled' } })
            .populate("user", "username email image")
            .populate("hotel", "name city")
            .populate("room", "roomType")
            .sort({ createdAt: -1 })
            .limit(10)

        res.json({
            success: true,
            stats: { totalUsers, totalHotels, totalRooms, totalBookings, totalRevenue, totalCommission, commissionRate },
            monthlyRevenue,
            recentBookings
        })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}
// GET /api/admin/users
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.json({ success: true, users });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE /api/admin/users/:id
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) return res.status(404).json({ success: false, message: "User not found" });
        res.json({ success: true, message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// PUT /api/admin/users/:id/role
export const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        if (!["user", "hotelOwner", "admin"].includes(role)) {
            return res.status(400).json({ success: false, message: "Invalid role" });
        }
        const user = await User.findByIdAndUpdate(id, { role }, { new: true });
        if (!user) return res.status(404).json({ success: false, message: "User not found" });
        res.json({ success: true, message: "Role updated", user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET /api/admin/hotels
export const getAllHotels = async (req, res) => {
    try {
        const hotels = await Hotel.find().populate("owner", "username email image").sort({ createdAt: -1 });
        res.json({ success: true, hotels });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE /api/admin/hotels/:id
export const deleteHotel = async (req, res) => {
    try {
        const { id } = req.params;
        await Hotel.findByIdAndDelete(id);
        await Room.deleteMany({ hotel: id });
        res.json({ success: true, message: "Hotel and its rooms deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET /api/admin/bookings
export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "username email image")
            .populate("hotel", "name city")
            .populate("room", "roomType pricePerNight")
            .sort({ createdAt: -1 });
        res.json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE /api/admin/bookings/:id
export const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        await Booking.findByIdAndDelete(id);
        res.json({ success: true, message: "Booking deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// PUT /api/admin/bookings/:id/status
export const updateBookingStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { isPaid } = req.body;
        const booking = await Booking.findByIdAndUpdate(id, { isPaid }, { new: true });
        if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
        res.json({ success: true, message: "Booking updated", booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET /api/admin/hotels/:id/rooms
export const getHotelRooms = async (req, res) => {
    try {
        const rooms = await Room.find({ hotel: req.params.id })
        res.json({ success: true, rooms })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}
// DELETE /api/admin/rooms/:id
export const deleteRoom = async (req, res) => {
    try {
        await Room.findByIdAndDelete(req.params.id)
        res.json({ success: true, message: "Room deleted successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}