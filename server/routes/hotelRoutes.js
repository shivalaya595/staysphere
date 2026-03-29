// import express from "express"
// import { protect } from "../middleware/authMiddleware.js"
// import { registerHotel } from "../controllers/hotelController.js"

// const hotelRouter = express.Router()

// hotelRouter.post('/',protect,registerHotel)

// export default hotelRouter

// import express from "express"
// import { registerHotel, getOwnerHotels, getAllHotels, deleteHotel } from "../controllers/hotelController.js"
// import { protect } from "../middleware/authMiddleware.js"

// const hotelRouter = express.Router()

// hotelRouter.post('/', protect, registerHotel)
// hotelRouter.get('/owner', protect, getOwnerHotels)
// hotelRouter.get('/', getAllHotels)
// hotelRouter.delete('/:id', protect, deleteHotel)

// export default hotelRouter

import express from "express"
import { registerHotel, getOwnerHotels, getAllHotels, deleteHotel, updateHotel } from "../controllers/hotelController.js"
import { protect } from "../middleware/authMiddleware.js"

const hotelRouter = express.Router()

hotelRouter.post('/', protect, registerHotel)
hotelRouter.get('/owner', protect, getOwnerHotels)
hotelRouter.get('/', getAllHotels)
hotelRouter.put('/:id', protect, updateHotel)
hotelRouter.delete('/:id', protect, deleteHotel)

export default hotelRouter

