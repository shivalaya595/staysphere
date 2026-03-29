import mongoose from "mongoose"

const reviewSchema = new mongoose.Schema({
    user: {
        type: String,
        required: true,
        ref: "User"
    },
    hotel: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Hotel"
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true })

// One review per user per hotel
reviewSchema.index({ user: 1, hotel: 1 }, { unique: true })

const Review = mongoose.model("Review", reviewSchema)
export default Review
