import express from "express"
import { createReview, getHotelReviews, checkCanReview } from "../controllers/reviewController.js"
import { protect } from "../middleware/authMiddleware.js"

const reviewRouter = express.Router()

reviewRouter.post('/', protect, createReview)
reviewRouter.get('/:hotelId', getHotelReviews)
reviewRouter.get('/check/:hotelId', protect, checkCanReview)

export default reviewRouter
