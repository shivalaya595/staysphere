

// import express from "express"
// import { createRoom, getOwnerRooms, getRooms, toggleRoomAvailability, updateRoom, deleteRoom } from "../controllers/roomController.js"
// import { protect } from "../middleware/authMiddleware.js"
// import upload from "../middleware/uploadMiddleware.js"

// const roomRouter = express.Router()

// roomRouter.post('/', upload.array("images", 4), protect, createRoom)
// roomRouter.post('/toggle-availability', protect, toggleRoomAvailability)
// roomRouter.get('/owner', protect, getOwnerRooms)
// roomRouter.get('/', getRooms)
// roomRouter.put("/update/:id", upload.array("images", 4), protect, updateRoom)
// roomRouter.delete("/delete/:id", protect, deleteRoom)

// export default roomRouter

import express from "express"
// import { createRoom, getOwnerRooms, getRooms, getRoomsByHotel, toggleRoomAvailability, updateRoom, deleteRoom } from "../controllers/roomController.js"
import { createRoom, getOwnerRooms, getRooms, getRoomsByHotel, toggleRoomAvailability, updateRoom, deleteRoom, getRoomById } from "../controllers/roomController.js"
import { protect } from "../middleware/authMiddleware.js"
import upload from "../middleware/uploadMiddleware.js"

const roomRouter = express.Router()

roomRouter.post('/', upload.array("images", 4), protect, createRoom)
roomRouter.post('/toggle-availability', protect, toggleRoomAvailability)
roomRouter.get('/owner', protect, getOwnerRooms)
roomRouter.get('/hotel/:hotelId', getRoomsByHotel)
roomRouter.get('/', getRooms)
roomRouter.put("/update/:id", upload.array("images", 4), protect, updateRoom)
roomRouter.delete("/delete/:id", protect, deleteRoom)
roomRouter.get('/:id', getRoomById) 

export default roomRouter
