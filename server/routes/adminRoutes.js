import express from "express";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import { getAllTickets, adminReply } from '../controllers/supportController.js'
import {
    verifyAdminPassword,
    getAdminDashboard,
    getAllUsers,
    deleteUser,
    deleteRoom,
    updateUserRole,
    getAllHotels,
    deleteHotel,
    getAllBookings,
    deleteBooking,
    updateBookingStatus,
    getHotelRooms,
} from "../controllers/adminController.js";

import { getAllWithdrawals, releaseWithdrawal } from '../controllers/withdrawalController.js'
import { getAllRefunds, approveRefund, rejectRefund } from '../controllers/refundController.js'





const adminRouter = express.Router();

// Any authenticated user can attempt this — grants admin role if password matches
adminRouter.post("/verify-password", protect, verifyAdminPassword);

// All routes below require the admin role
adminRouter.get("/dashboard", adminOnly, getAdminDashboard);

adminRouter.get("/users", adminOnly, getAllUsers);
adminRouter.delete("/users/:id", adminOnly, deleteUser);
adminRouter.put("/users/:id/role", adminOnly, updateUserRole);

adminRouter.get("/hotels", adminOnly, getAllHotels);
adminRouter.delete("/hotels/:id", adminOnly, deleteHotel);

adminRouter.get("/bookings", adminOnly, getAllBookings);
adminRouter.delete("/bookings/:id", adminOnly, deleteBooking);
adminRouter.put("/bookings/:id/status", adminOnly, updateBookingStatus);
adminRouter.get('/hotels/:id/rooms', adminOnly, getHotelRooms)
adminRouter.delete('/rooms/:id', adminOnly, deleteRoom)

adminRouter.get('/withdrawals', adminOnly, getAllWithdrawals)
adminRouter.put('/withdrawals/:id/release', adminOnly, releaseWithdrawal)

adminRouter.get('/refunds', adminOnly, getAllRefunds)
adminRouter.put('/refunds/:id/approve', adminOnly, approveRefund)
adminRouter.put('/refunds/:id/reject', adminOnly, rejectRefund)

adminRouter.get('/support', adminOnly, getAllTickets)
adminRouter.post('/support/:id/reply', adminOnly, adminReply)

export default adminRouter;
