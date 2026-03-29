import RefundRequest from '../models/RefundRequest.js'
import Booking from '../models/Booking.js'
import Room from '../models/Room.js'
import User from '../models/User.js'

// Helper — calculate refund based on time since booking
const calculateRefund = (bookingCreatedAt, totalPrice) => {
    const now = new Date()
    const bookedAt = new Date(bookingCreatedAt)
    const hoursSinceBooking = (now - bookedAt) / (1000 * 60 * 60)

    if (hoursSinceBooking <= 24) {
        return {
            percent: 100,
            amount: totalPrice,
            reason: 'Cancelled within 24 hours of booking — full refund'
        }
    } else if (hoursSinceBooking <= 72) { // 3 days
        return {
            percent: 50,
            amount: parseFloat((totalPrice * 0.5).toFixed(2)),
            reason: 'Cancelled within 3 days of booking — 50% refund'
        }
    } else {
        return {
            percent: 0,
            amount: 0,
            reason: 'Cancelled after 3 days of booking — no refund'
        }
    }
}

// POST /api/refunds/request — User cancels booking and requests refund
export const requestRefund = async (req, res) => {
    try {
        const clerkUserId = req.auth().userId
        const { bookingId, reason } = req.body

        const booking = await Booking.findById(bookingId)
        if (!booking) return res.json({ success: false, message: 'Booking not found' })
        if (booking.user.toString() !== clerkUserId)
            return res.json({ success: false, message: 'Unauthorized' })
        if (booking.status === 'cancelled')
            return res.json({ success: false, message: 'Booking already cancelled' })

        // Check if refund already requested
        const existing = await RefundRequest.findOne({ booking: bookingId })
        if (existing) return res.json({ success: false, message: 'Refund already requested for this booking' })

        // const user = await User.findById(clerkUserId)
        // const { percent, amount, reason: refundReason } = calculateRefund(booking.createdAt, booking.totalPrice)

        // // Cancel the booking and make room available again
        // // booking.status = 'cancelled'
        // // await booking.save()

        // // // Make room available again
        // // await Room.findByIdAndUpdate(booking.room, { isAvailable: true })
        // booking.status = 'cancel_requested'
        // await booking.save()

        // // If unpaid — just cancel, no refund needed
        // if (!booking.isPaid) {
        //     return res.json({ success: true, message: 'Booking cancelled successfully', refundAmount: 0, refundPercent: 0 })
        // }
        const user = await User.findById(clerkUserId)

        // If unpaid — cancel immediately, no refund needed
        if (!booking.isPaid) {
            booking.status = 'cancelled'
            await booking.save()
            await Room.findByIdAndUpdate(booking.room, { isAvailable: true })
            return res.json({ success: true, message: 'Booking cancelled successfully', refundAmount: 0, refundPercent: 0 })
        }

        // Paid booking — mark as cancel_requested and create refund
        const { percent, amount, reason: refundReason } = calculateRefund(booking.createdAt, booking.totalPrice)
        booking.status = 'cancel_requested'
        await booking.save()

        // Create refund request
        const refund = await RefundRequest.create({
            booking: bookingId,
            user: clerkUserId,
            userName: user?.username || 'Unknown',
            userEmail: user?.email || '',
            totalPrice: booking.totalPrice,
            refundAmount: amount,
            refundPercent: percent,
            reason: reason || refundReason,
        })

        res.json({
            success: true,
            message: percent > 0 ? `Booking cancelled. Refund of ₹${amount} will be processed.` : 'Booking cancelled. No refund applicable.',
            refund,
            refundAmount: amount,
            refundPercent: percent,
            refundReason
        })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// GET /api/refunds/preview/:bookingId — Preview refund amount before cancelling
export const previewRefund = async (req, res) => {
    try {
        const { bookingId } = req.params
        const booking = await Booking.findById(bookingId)
        if (!booking) return res.json({ success: false, message: 'Booking not found' })

        const { percent, amount, reason } = calculateRefund(booking.createdAt, booking.totalPrice)
        res.json({ success: true, percent, amount, reason, totalPrice: booking.totalPrice, isPaid: booking.isPaid })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// GET /api/refunds/user — User sees their refund requests
export const getUserRefunds = async (req, res) => {
    try {
        const clerkUserId = req.auth().userId
        const refunds = await RefundRequest.find({ user: clerkUserId }).populate('booking').sort({ createdAt: -1 })
        res.json({ success: true, refunds })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// GET /api/admin/refunds — Admin sees all refund requests
export const getAllRefunds = async (req, res) => {
    try {
        const refunds = await RefundRequest.find().populate('booking').sort({ createdAt: -1 })
        res.json({ success: true, refunds })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// PUT /api/admin/refunds/:id/approve — Admin approves refund
export const approveRefund = async (req, res) => {
    try {
        const { id } = req.params
        const refund = await RefundRequest.findById(id)
        if (!refund) return res.json({ success: false, message: 'Refund not found' })
        if (refund.status !== 'pending') return res.json({ success: false, message: 'Already processed' })

        const now = new Date()
        const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '')
        const random = Math.floor(Math.random() * 900000 + 100000)
        const refundId = `REF${dateStr}${random}`

        // refund.status = 'approved'
        // refund.refundId = refundId
        // refund.processedAt = now
        // await refund.save()

        // res.json({ success: true, message: 'Refund approved', refund })
        refund.status = 'approved'
        refund.refundId = refundId
        refund.processedAt = now
        await refund.save()

        // NOW cancel the booking and free the room
        await Booking.findByIdAndUpdate(refund.booking, { status: 'cancelled' })
        await Room.findByIdAndUpdate(
            (await Booking.findById(refund.booking)).room,
            { isAvailable: true }
        )

        res.json({ success: true, message: 'Refund approved', refund })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// PUT /api/admin/refunds/:id/reject — Admin rejects refund
export const rejectRefund = async (req, res) => {
    try {
        const { id } = req.params
        const refund = await RefundRequest.findById(id)
        if (!refund) return res.json({ success: false, message: 'Refund not found' })
        if (refund.status !== 'pending') return res.json({ success: false, message: 'Already processed' })

        // refund.status = 'rejected'
        // refund.processedAt = new Date()
        // await refund.save()

        // res.json({ success: true, message: 'Refund rejected', refund })
        refund.status = 'rejected'
        refund.processedAt = new Date()
        await refund.save()

        // Restore booking to confirmed status
        await Booking.findByIdAndUpdate(refund.booking, { status: 'confirmed' })

        res.json({ success: true, message: 'Refund rejected', refund })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}
