// import mongoose from 'mongoose'

// const messageSchema = new mongoose.Schema({
//     sender: { type: String, enum: ['user', 'admin'], required: true },
//     message: { type: String, required: true },
//     createdAt: { type: Date, default: Date.now }
// })

// const supportTicketSchema = new mongoose.Schema({
//     ticketId: { type: String, unique: true },
//     user: { type: String, required: true },       // Clerk userId
//     userName: { type: String },
//     userEmail: { type: String },
//     subject: { type: String, required: true },
//     category: {
//         type: String,
//         enum: ['Payment Issue', 'Booking Problem', 'Refund Query', 'Hotel Complaint', 'Other'],
//         required: true
//     },
//     status: {
//         type: String,
//         enum: ['open', 'replied', 'closed'],
//         default: 'open'
//     },
//     messages: [messageSchema],
// }, { timestamps: true })

// // Auto-generate ticketId before saving
// supportTicketSchema.pre('save', function (next) {
//     if (!this.ticketId) {
//         const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '')
//         const random = Math.floor(Math.random() * 900000 + 100000)
//         this.ticketId = `TKT-${dateStr}-${random}`
//     }
//     next()
// })

// export default mongoose.model('SupportTicket', supportTicketSchema)
import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema({
    sender: { type: String, enum: ['user', 'admin'], required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
})

const supportTicketSchema = new mongoose.Schema({
    ticketId: {
        type: String,
        unique: true,
        default: () => {
            const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '')
            const random = Math.floor(Math.random() * 900000 + 100000)
            return `TKT-${dateStr}-${random}`
        }
    },
    user: { type: String, required: true },
    userName: { type: String },
    userEmail: { type: String },
    subject: { type: String, required: true },
    category: {
        type: String,
        enum: ['Payment Issue', 'Booking Problem', 'Refund Query', 'Hotel Complaint', 'Other'],
        required: true
    },
    status: {
        type: String,
        enum: ['open', 'replied', 'closed'],
        default: 'open'
    },
    messages: [messageSchema],
}, { timestamps: true })

export default mongoose.model('SupportTicket', supportTicketSchema)