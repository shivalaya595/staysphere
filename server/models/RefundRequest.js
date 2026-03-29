import mongoose from 'mongoose'

const refundSchema = new mongoose.Schema({
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    user: { type: String, required: true },         // Clerk userId
    userName: { type: String },
    userEmail: { type: String },
    totalPrice: { type: Number, required: true },
    refundAmount: { type: Number, required: true },
    refundPercent: { type: Number, required: true }, // 100, 50, or 0
    reason: { type: String },                        // why this refund %
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    refundId: { type: String },                      // REF20260312XXXXXX
    processedAt: { type: Date },
}, { timestamps: true })

export default mongoose.model('RefundRequest', refundSchema)
