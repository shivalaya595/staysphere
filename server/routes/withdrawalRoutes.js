import express from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { requestWithdrawal, getOwnerWithdrawals } from '../controllers/withdrawalController.js'

const withdrawalRouter = express.Router()

withdrawalRouter.post('/request', protect, requestWithdrawal)
withdrawalRouter.get('/owner', protect, getOwnerWithdrawals)

export default withdrawalRouter
