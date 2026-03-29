import mongoose from "mongoose";

const bookingSchema = mongoose.Schema({
    user: {
        type: String,
        ref: "User",
        required: true
    },
    room: {
        type: String,
        ref: "Room",
        required: true
    },
    hotel: {
        type: String,
        ref: "Hotel",
        required: true
    },
    checkInDate: {
        type: Date,
        required: true
    },
    checkOutDate: {
        type: Date,
        required: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    commission: {
        type: Number,
        default: 0
    },
    ownerEarnings: {
        type: Number,
        default: 0
    },
    commissionRate: {
        type: Number,
        default: 10
    },
    guests: {
        type: Number,
        required: true
    },
    // status: {
    //     type: String,
    //     enum: ["pending", "confirmed", "cancelled"],
    //     default: "pending"
    // },
    status: {
        type: String,
        enum: ["pending", "confirmed", "cancelled", "cancel_requested"],
        default: "pending"
    },
    paymentMethod: {
        type: String,
        required: true,
        default: "Pay At Hotel"
    },
    isPaid: {
        type: Boolean,
        default: false
    },

}, { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema)
export default Booking