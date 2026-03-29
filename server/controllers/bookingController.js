// // function to check availabilty of room

// import transporter from "../configs/nodemailer.js"
// import Booking from "../models/Booking.js"
// import Hotel from "../models/Hotel.js"
// import Room from "../models/Room.js"
// import User from "../models/User.js"
// import stripe from "stripe";
// import dotenv from "dotenv"
// dotenv.config()


// const checkAvailability = async ({ checkInDate, checkOutDate, room }) => {
//     try {
//         const bookings = await Booking.find({
//             room,
//             checkInDate: { $lte: checkOutDate },
//             checkOutDate: { $gte: checkInDate }
//         })
//         const isAvailable = bookings.length === 0
//         return isAvailable
//     } catch (error) {
//         console.log(error.message)
//     }
// }

// // api to check availabilty of room 
// // post/api/bookings/check-avaialbilty 

// export const checkAvailabilityAPI = async (req, res) => {
//     try {
//         const { room, checkInDate, checkOutDate } = req.body
//         const isAvailable = await checkAvailability({ checkInDate, checkOutDate, room })
//         res.json({ success: true, isAvailable })
//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }

// // api to create new booking 
// // post/api/bookings/book 

// export const createBooking = async (req, res) => {
//     try {
//         const { room, checkInDate, checkOutDate, guests } = req.body

//         // const user = req.user._id
//         const clerkUserId = req.auth().userId
//         const user = await User.findOne({ _id: clerkUserId })
//         if (!user) {
//             return res.status(404).json({ success: false, message: "User not found" })
//         }

//         const isAvailable = await checkAvailability({
//             checkInDate,
//             checkOutDate,
//             room
//         })

//         if (!isAvailable) {
//             return res.json({ success: false, message: "room is not avaiable" })
//         }

//         const roomData = await Room.findById(room).populate("hotel");
//         let totalPrice = roomData.pricePerNight

//         const checkIn = new Date(checkInDate)
//         const checkOut = new Date(checkOutDate)
//         const timeDiff = checkOut.getTime() - checkIn.getTime()

//         const nights = Math.ceil(timeDiff / (1000 * 3600 * 24))
//         totalPrice *= nights


//         const COMMISSION_RATE = Number(process.env.COMMISSION_RATE) || 10
//         const commission = parseFloat(((COMMISSION_RATE / 100) * totalPrice).toFixed(2))
//         const ownerEarnings = parseFloat((totalPrice - commission).toFixed(2))

//         const booking = await Booking.create({
//             user,
//             room,
//             hotel: roomData.hotel._id,
//             guests: +guests,
//             checkInDate,
//             checkOutDate,
//             totalPrice,
//             commission,
//             ownerEarnings,
//             commissionRate: COMMISSION_RATE,
//         })

//         const mailOptions = {
//             from: process.env.SENDER_EMAIL,
//             to: user.email,
//             subject: 'Hotel Booking Details',
//             html: `<h2> Your Details<h2>
//                 <p> Dear ${user.username},</p>
//                 <p> Thank you for your booking! Here are your details:</p>
//                 <ul>
//                     <li><strong>Booking ID:</strong> ${booking._id}</li>
//                     <li><strong>Hotel Name:</strong> ${roomData.hotel.name}</li>
//                     <li><strong>Location:</strong> ${roomData.hotel.address}</li>
//                     <li><strong>Date:</strong> ${booking.checkInDate.toDateString()}</li>
//                     <li><strong>Booking Amount:</strong>${process.env.CURRENCY || '$'} ${booking.totalPrice}/night</li>
//                 </ul>
//                 <p> we look forward to welcoming you! </p>
//                 <p> If you need to make any changes , feel free to contact us. </p>`
//         }
//         try {
//             await transporter.sendMail(mailOptions)
//             console.log("Email sent successfully to:", user.email)
//         } catch (emailError) {
//             console.log("Email error:", emailError.message)
//         }

//         res.json({ success: true, message: "Booking created successfully" })

//     } catch (error) {
//         console.log(error)
//         res.json({ success: false, message: "Failed to create booking" })
//     }

// }

// // api to get all booking for a user 
// // get/api/bookings/user 

// export const getUserBookings = async (req, res) => {
//     try {
//         const user = req.user._id
//         const bookings = await Booking.find({ user }).populate("room hotel").sort({ createdAt: -1 })
//         res.json({ success: true, bookings })
//     } catch (error) {
//         console.log(error)
//         res.json({ success: false, message: "failed to fetch bookings" })
//     }
// }

// export const getHotelBookings = async (req, res) => {
//     try {
//         const hotel = await Hotel.findOne({ owner: req.auth().userId })
//         if (!hotel) {
//             return res.json({ success: false, message: "no hotel found" })
//         }
//         const bookings = await Booking.find({ hotel: hotel._id }).populate("room hotel user").sort({ createdAt: -1 })

//         // total bookings 
//         const totalBookings = bookings.length

//         // total revenue 

//         // res.json({ success: true, dashboardData: { totalBookings, totalRevenue, bookings } })
//         const totalRevenue = bookings.reduce((acc, booking) => acc + booking.totalPrice, 0)
//         const totalOwnerEarnings = bookings.reduce((acc, booking) => acc + (booking.ownerEarnings || 0), 0)

//         res.json({ success: true, dashboardData: { totalBookings, totalRevenue, totalOwnerEarnings, bookings } })

//     } catch (error) {
//         res.json({ success: false, message: "failed to fetch bookings" })
//     }
// }

// export const stripePayment = async (req, res) => {
//     try {
//         console.log("1")
//         const { bookingId } = req.body
//         const booking = await Booking.findById(bookingId);
//         const roomData = await Room.findById(booking.room).populate('hotel')
//         const totalPrice = booking.totalPrice
//         const { origin } = req.headers
//         const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY)
//         console.log("2")
//         const line_items = [{
//             price_data: {
//                 currency: "usd",
//                 product_data: {
//                     name: roomData.hotel.name,
//                 },
//                 unit_amount: totalPrice * 100,
//             },
//             quantity: 1,
//         }]
//         const session = await stripeInstance.checkout.sessions.create({
//             line_items,
//             mode: "payment",
//             success_url: `${origin}/loader/my-bookings`,
//             cancel_url: `${origin}/loader/my-bookings`,
//             metadata: {
//                 bookingId,
//             }
//         })
//         console.log("3")
//         res.json({
//             success: true, url: session.url
//         })
//     } catch (error) {
//         console.log(error)
//         res.json({
//             success: false, message: "Payment Failed"
//         })
//     }
// }

import transporter from "../configs/nodemailer.js"
import Booking from "../models/Booking.js"
import Hotel from "../models/Hotel.js"
import Room from "../models/Room.js"
import User from "../models/User.js"
import stripe from "stripe"
import dotenv from "dotenv"
dotenv.config()

const checkAvailability = async ({ checkInDate, checkOutDate, room }) => {
    try {
        const bookings = await Booking.find({
            room,
            checkInDate: { $lte: checkOutDate },
            checkOutDate: { $gte: checkInDate }
        })
        return bookings.length === 0
    } catch (error) {
        console.log(error.message)
    }
}

export const checkAvailabilityAPI = async (req, res) => {
    try {
        const { room, checkInDate, checkOutDate } = req.body
        const isAvailable = await checkAvailability({ checkInDate, checkOutDate, room })
        res.json({ success: true, isAvailable })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const createBooking = async (req, res) => {
    try {
        const { room, checkInDate, checkOutDate, guests } = req.body
        const clerkUserId = req.auth().userId
        const user = await User.findOne({ _id: clerkUserId })
        if (!user) return res.status(404).json({ success: false, message: "User not found" })

        const isAvailable = await checkAvailability({ checkInDate, checkOutDate, room })
        if (!isAvailable) return res.json({ success: false, message: "Room is not available" })

        const roomData = await Room.findById(room).populate("hotel")
        let totalPrice = roomData.pricePerNight
        const checkIn = new Date(checkInDate)
        const checkOut = new Date(checkOutDate)
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 3600 * 24))
        totalPrice *= nights

        const COMMISSION_RATE = Number(process.env.COMMISSION_RATE) || 10
        const commission = parseFloat(((COMMISSION_RATE / 100) * totalPrice).toFixed(2))
        const ownerEarnings = parseFloat((totalPrice - commission).toFixed(2))

        const booking = await Booking.create({
            user,
            room,
            hotel: roomData.hotel._id,
            guests: +guests,
            checkInDate,
            checkOutDate,
            totalPrice,
            commission,
            ownerEarnings,
            commissionRate: COMMISSION_RATE,
        })

        try {
            await transporter.sendMail({
                from: process.env.SENDER_EMAIL,
                to: user.email,
                subject: 'Hotel Booking Details',
                html: `<h2>Your Booking Details</h2>
                    <p>Dear ${user.username},</p>
                    <p>Thank you for your booking!</p>
                    <ul>
                        <li><strong>Booking ID:</strong> ${booking._id}</li>
                        <li><strong>Hotel:</strong> ${roomData.hotel.name}</li>
                        <li><strong>Location:</strong> ${roomData.hotel.address}</li>
                        <li><strong>Check-in:</strong> ${booking.checkInDate.toDateString()}</li>
                        <li><strong>Amount:</strong> ${process.env.CURRENCY || '$'}${booking.totalPrice}</li>
                    </ul>`
            })
            console.log("Email sent to:", user.email)
        } catch (emailError) {
            console.log("Email error:", emailError.message)
        }

        res.json({ success: true, message: "Booking created successfully" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Failed to create booking" })
    }
}

export const getUserBookings = async (req, res) => {
    try {
        const user = req.user._id
        const bookings = await Booking.find({ user }).populate("room hotel").sort({ createdAt: -1 })
        res.json({ success: true, bookings })
    } catch (error) {
        res.json({ success: false, message: "Failed to fetch bookings" })
    }
}

// Get bookings for ALL hotels owned by the user
export const getHotelBookings = async (req, res) => {
    try {
        const owner = req.auth().userId
        const { hotelId } = req.query

        let hotels
        if (hotelId) {
            hotels = await Hotel.find({ _id: hotelId, owner })
        } else {
            hotels = await Hotel.find({ owner })
        }

        if (!hotels.length) return res.json({ success: false, message: "No hotels found" })

        const hotelIds = hotels.map(h => h._id)
        const bookings = await Booking.find({ hotel: { $in: hotelIds } })
            //     .populate("room hotel user").sort({ createdAt: -1 })
            // const bookings = await Booking.find({ hotel: { $in: hotelIds }, status: { $ne: 'cancelled' } })
            .populate("room hotel user").sort({ createdAt: -1 })

        // const totalBookings = bookings.length
        // const totalRevenue = bookings.reduce((acc, b) => acc + b.totalPrice, 0)
        // const totalOwnerEarnings = bookings.reduce((acc, b) => acc + (b.ownerEarnings || 0), 0)
        const totalRevenue = bookings.filter(b => b.status !== 'cancelled').reduce((acc, b) => acc + b.totalPrice, 0)
        const totalOwnerEarnings = bookings.filter(b => b.status !== 'cancelled').reduce((acc, b) => acc + (b.ownerEarnings || 0), 0)
        const totalBookings = bookings.filter(b => b.status !== 'cancelled').length

        res.json({ success: true, dashboardData: { totalBookings, totalRevenue, totalOwnerEarnings, bookings } })
    } catch (error) {
        res.json({ success: false, message: "Failed to fetch bookings" })
    }
}

export const stripePayment = async (req, res) => {
    try {
        const { bookingId } = req.body
        const booking = await Booking.findById(bookingId)
        const roomData = await Room.findById(booking.room).populate('hotel')
        const totalPrice = booking.totalPrice
        const { origin } = req.headers
        const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY)

        const session = await stripeInstance.checkout.sessions.create({
            line_items: [{
                price_data: {
                    currency: "inr",
                    product_data: { name: roomData.hotel.name },
                    unit_amount: totalPrice * 100,
                },
                quantity: 1,
            }],
            mode: "payment",
            success_url: `${origin}/loader/my-bookings`,
            cancel_url: `${origin}/loader/my-bookings`,
            metadata: { bookingId }
        })

        res.json({ success: true, url: session.url })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Payment Failed" })
    }
}
