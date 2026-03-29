import WithdrawalRequest from '../models/WithdrawalRequest.js'
import Booking from '../models/Booking.js'
import Hotel from '../models/Hotel.js'
import User from '../models/User.js'

// Helper — get owner earnings from their hotels
const getOwnerEarnings = async (ownerClerkId) => {
    const hotels = await Hotel.find({ owner: ownerClerkId })
    console.log('ownerClerkId:', ownerClerkId)
    console.log('hotels found:', hotels.length)
    const hotelIds = hotels.map(h => h._id.toString())

    const bookingData = await Booking.aggregate([
        { $match: { hotel: { $in: hotelIds }, isPaid: true, status: { $ne: 'cancelled' } } },
        { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' }, totalCommission: { $sum: '$commission' } } }
    ])
    const totalRevenue = bookingData[0]?.totalRevenue || 0
    const totalCommission = bookingData[0]?.totalCommission || 0
    return { ownerEarnings: totalRevenue - totalCommission, totalRevenue, totalCommission }
}

// POST /api/withdrawals/request
export const requestWithdrawal = async (req, res) => {
    try {
        const owner = req.auth().userId
        const { amount, paymentMethod, bankName, accountHolder, accountNumber, ifscCode, upiId } = req.body

        if (!amount || amount < 1000)
            return res.json({ success: false, message: 'Minimum withdrawal amount is ₹1000' })

        const { ownerEarnings } = await getOwnerEarnings(owner)

        const withdrawn = await WithdrawalRequest.aggregate([
            { $match: { owner, status: 'completed' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ])
        const totalWithdrawn = withdrawn[0]?.total || 0
        const availableBalance = ownerEarnings - totalWithdrawn

        if (amount > availableBalance)
            return res.json({ success: false, message: `Insufficient balance. Available: ₹${availableBalance.toFixed(2)}` })

        // const user = await User.findOne({ clerkId: owner })
        const user = await User.findById(owner)

        const withdrawal = await WithdrawalRequest.create({
            owner,
            ownerName: user?.username || 'Unknown',
            ownerEmail: user?.email || '',
            amount,
            paymentMethod,
            bankName: paymentMethod === 'bank' ? bankName : undefined,
            accountHolder: paymentMethod === 'bank' ? accountHolder : undefined,
            accountNumber: paymentMethod === 'bank' ? accountNumber : undefined,
            ifscCode: paymentMethod === 'bank' ? ifscCode : undefined,
            upiId: paymentMethod === 'upi' ? upiId : undefined,
        })

        res.json({ success: true, message: 'Withdrawal request submitted successfully', withdrawal })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// GET /api/withdrawals/owner
export const getOwnerWithdrawals = async (req, res) => {
    try {
        const owner = req.auth().userId

        const { ownerEarnings } = await getOwnerEarnings(owner)

        const withdrawn = await WithdrawalRequest.aggregate([
            { $match: { owner, status: 'completed' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ])
        const totalWithdrawn = withdrawn[0]?.total || 0
        const availableBalance = ownerEarnings - totalWithdrawn

        const withdrawals = await WithdrawalRequest.find({ owner }).sort({ createdAt: -1 })
        res.json({ success: true, withdrawals, availableBalance, ownerEarnings, totalWithdrawn })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// GET /api/admin/withdrawals
export const getAllWithdrawals = async (req, res) => {
    try {
        const withdrawals = await WithdrawalRequest.find().sort({ createdAt: -1 })
        res.json({ success: true, withdrawals })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// PUT /api/admin/withdrawals/:id/release
export const releaseWithdrawal = async (req, res) => {
    try {
        const { id } = req.params
        const withdrawal = await WithdrawalRequest.findById(id)
        if (!withdrawal) return res.json({ success: false, message: 'Withdrawal not found' })
        if (withdrawal.status === 'completed') return res.json({ success: false, message: 'Already released' })

        const now = new Date()
        const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '')
        const random = Math.floor(Math.random() * 900000 + 100000)
        const transactionId = withdrawal.paymentMethod === 'upi'
            ? `UTR${dateStr}${random}`
            : `TXN${dateStr}${random}`

        withdrawal.status = 'completed'
        withdrawal.transactionId = transactionId
        withdrawal.paidAt = now
        await withdrawal.save()

        res.json({ success: true, message: 'Payment released successfully', withdrawal })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}