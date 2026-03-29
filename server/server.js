import express from "express"
import "dotenv/config"
import cors from "cors"
import { clerkMiddleware } from '@clerk/express'
import connectdb from "./configs/db.js"
import dns from "dns"
import clerkWebhooks from "./controllers/clerkWebhooks.js"
import userRouter from "./routes/userRoutes.js"
import hotelRouter from "./routes/hotelRoutes.js"
import cloudinary from "./configs/cloudinary.js"
import roomRouter from "./routes/roomRoutes.js"
import bookingRouter from "./routes/bookingRoutes.js"
import { stripeWebhooks } from "./controllers/stripeWebhooks.js"
import adminRouter from "./routes/adminRoutes.js"
import reviewRouter from "./routes/reviewRoutes.js"
import withdrawalRouter from './routes/withdrawalRoutes.js'
import refundRouter from './routes/refundRoutes.js'
import supportRouter from './routes/supportRoutes.js'



// import Booking from "./models/Booking.js"
dns.setServers(["8.8.8.8"]);

connectdb()
 
// connectCloudinary()

const app=express()
// app.use(cors())
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}))

// api to listen to stripe webhooks 
app.post('/api/stripe', express.raw({type:"application/json"}), stripeWebhooks)

app.use(express.json())
app.use(clerkMiddleware())

app.use("/api/clerk",clerkWebhooks)

app.get('/',(req,res)=>res.send("api is working fine"))

app.use('/api/user',userRouter)
app.use('/api/hotels',hotelRouter)
app.use('/api/rooms',roomRouter)
app.use('/api/bookings',bookingRouter)
app.use('/api/admin', adminRouter)
app.use('/api/reviews', reviewRouter)
app.use('/api/withdrawals', withdrawalRouter)
app.use('/api/refunds', refundRouter)
app.use('/api/support', supportRouter)


const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>console.log(`server is running on port ${PORT}`)) 