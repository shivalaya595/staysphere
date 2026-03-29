import SupportTicket from '../models/SupportTicket.js'
import User from '../models/User.js'

// POST /api/support/create — User creates a ticket
// export const createTicket = async (req, res) => {
//     try {
//         const clerkUserId = req.auth().userId
//         const { subject, category, message } = req.body

//         if (!subject || !category || !message)
//             return res.json({ success: false, message: 'All fields are required' })

//         const user = await User.findById(clerkUserId)

//         const ticket = await SupportTicket.create({
//             user: clerkUserId,
//             userName: user?.username || 'Unknown',
//             userEmail: user?.email || '',
//             subject,
//             category,
//             messages: [{ sender: 'user', message }]
//         })

//         res.json({ success: true, message: 'Ticket submitted successfully', ticket })
//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }
export const createTicket = async (req, res) => {
    try {
        const { userId } = req.auth()
        console.log('userId:', userId)  // ← add this
        const { subject, category, message } = req.body
        console.log('body:', { subject, category, message })  // ← add this

        if (!subject || !category || !message)
            return res.json({ success: false, message: 'All fields are required' })

        const user = await User.findById(userId)
        console.log('user:', user)  // ← add this

        const ticket = await SupportTicket.create({
            user: userId,
            userName: user?.username || 'Unknown',
            userEmail: user?.email || '',
            subject,
            category,
            messages: [{ sender: 'user', message }]
        })

        res.json({ success: true, message: 'Ticket submitted successfully', ticket })
    } catch (error) {
        console.log('FULL ERROR:', error)  // ← add this
        res.json({ success: false, message: error.message })
    }
}

// GET /api/support/user — User sees their tickets
export const getUserTickets = async (req, res) => {
    try {
        const clerkUserId = req.auth().userId
        const tickets = await SupportTicket.find({ user: clerkUserId }).sort({ createdAt: -1 })
        res.json({ success: true, tickets })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// POST /api/support/:id/reply-user — User replies to a ticket
export const userReply = async (req, res) => {
    try {
        const clerkUserId = req.auth().userId
        const { id } = req.params
        const { message } = req.body

        const ticket = await SupportTicket.findById(id)
        if (!ticket) return res.json({ success: false, message: 'Ticket not found' })
        if (ticket.user !== clerkUserId) return res.json({ success: false, message: 'Unauthorized' })
        if (ticket.status === 'closed') return res.json({ success: false, message: 'Ticket is closed' })

        ticket.messages.push({ sender: 'user', message })
        ticket.status = 'open'
        await ticket.save()

        res.json({ success: true, message: 'Reply sent', ticket })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// POST /api/support/:id/close — User closes ticket
export const closeTicket = async (req, res) => {
    try {
        const clerkUserId = req.auth().userId
        const { id } = req.params

        const ticket = await SupportTicket.findById(id)
        if (!ticket) return res.json({ success: false, message: 'Ticket not found' })
        if (ticket.user !== clerkUserId) return res.json({ success: false, message: 'Unauthorized' })

        ticket.status = 'closed'
        await ticket.save()

        res.json({ success: true, message: 'Ticket closed', ticket })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// GET /api/admin/support — Admin sees all tickets
export const getAllTickets = async (req, res) => {
    try {
        const tickets = await SupportTicket.find().sort({ createdAt: -1 })
        res.json({ success: true, tickets })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// POST /api/admin/support/:id/reply — Admin replies to ticket
export const adminReply = async (req, res) => {
    try {
        const { id } = req.params
        const { message } = req.body

        const ticket = await SupportTicket.findById(id)
        if (!ticket) return res.json({ success: false, message: 'Ticket not found' })
        if (ticket.status === 'closed') return res.json({ success: false, message: 'Ticket is closed' })

        ticket.messages.push({ sender: 'admin', message })
        ticket.status = 'replied'
        await ticket.save()

        res.json({ success: true, message: 'Reply sent', ticket })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}
