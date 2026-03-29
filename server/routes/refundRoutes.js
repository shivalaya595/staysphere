import express from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { requestRefund, previewRefund, getUserRefunds } from '../controllers/refundController.js'

const refundRouter = express.Router()

refundRouter.post('/request', protect, requestRefund)
refundRouter.get('/preview/:bookingId', protect, previewRefund)
refundRouter.get('/user', protect, getUserRefunds)

export default refundRouter
