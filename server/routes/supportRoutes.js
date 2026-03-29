import express from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { createTicket, getUserTickets, userReply, closeTicket } from '../controllers/supportController.js'

const supportRouter = express.Router()

supportRouter.post('/create', protect, createTicket)
supportRouter.get('/user', protect, getUserTickets)
supportRouter.post('/:id/reply-user', protect, userReply)
supportRouter.post('/:id/close', protect, closeTicket)

export default supportRouter
