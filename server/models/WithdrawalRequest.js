import mongoose from 'mongoose'

const withdrawalSchema = new mongoose.Schema({
    owner: { type: String, required: true }, // Clerk userId
    ownerName: { type: String },
    ownerEmail: { type: String },
    amount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['bank', 'upi'], required: true },
    // Bank details
    bankName: { type: String },
    accountHolder: { type: String },
    accountNumber: { type: String },
    ifscCode: { type: String },
    // UPI details
    upiId: { type: String },
    // Status
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
    transactionId: { type: String },
    paidAt: { type: Date },
    note: { type: String },
}, { timestamps: true })

export default mongoose.model('WithdrawalRequest', withdrawalSchema)
