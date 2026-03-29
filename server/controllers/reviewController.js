import Review from "../models/Review.js"
import Booking from "../models/Booking.js"
import Hotel from "../models/Hotel.js"

// POST /api/reviews — create a review
export const createReview = async (req, res) => {
    try {
        const { hotelId, rating, comment } = req.body
        const userId = req.auth().userId

        // Check if user has a completed (paid) booking at this hotel
        const booking = await Booking.findOne({
            user: userId,
            hotel: hotelId,
            isPaid: true
        })

        if (!booking) {
            return res.json({ success: false, message: "You can only review hotels you have stayed at" })
        }

        // Check if already reviewed
        const existing = await Review.findOne({ user: userId, hotel: hotelId })
        if (existing) {
            return res.json({ success: false, message: "You have already reviewed this hotel" })
        }

        const review = await Review.create({ user: userId, hotel: hotelId, rating, comment })

        // Update hotel average rating
        await updateHotelRating(hotelId)

        res.json({ success: true, message: "Review submitted successfully", review })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// GET /api/reviews/:hotelId — get all reviews for a hotel
export const getHotelReviews = async (req, res) => {
    try {
        const { hotelId } = req.params
        const reviews = await Review.find({ hotel: hotelId })
            .populate("user", "username image")
            .sort({ createdAt: -1 })

        const avgRating = reviews.length > 0
            ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
            : 0

        res.json({ success: true, reviews, avgRating, totalReviews: reviews.length })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// GET /api/reviews/check/:hotelId — check if user can review
export const checkCanReview = async (req, res) => {
    try {
        const { hotelId } = req.params
        const userId = req.auth().userId

        const booking = await Booking.findOne({ user: userId, hotel: hotelId, isPaid: true })
        const alreadyReviewed = await Review.findOne({ user: userId, hotel: hotelId })

        res.json({
            success: true,
            canReview: !!booking && !alreadyReviewed,
            alreadyReviewed: !!alreadyReviewed,
            hasBooking: !!booking
        })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Helper to update hotel average rating
const updateHotelRating = async (hotelId) => {
    const reviews = await Review.find({ hotel: hotelId })
    const avgRating = reviews.length > 0
        ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        : 0
    await Hotel.findByIdAndUpdate(hotelId, {
        avgRating: parseFloat(avgRating.toFixed(1)),
        totalReviews: reviews.length
    })
}
