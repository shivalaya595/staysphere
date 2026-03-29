import Hotel from "../models/Hotel.js"
import cloudinary from "../configs/cloudinary.js"
import User from "../models/User.js"

// POST /api/hotels - Register a new hotel (multiple allowed per owner)
export const registerHotel = async (req, res) => {
    try {
        // const { name, contact, address, city } = req.body
        const { name, contact, address, city, lat, lng } = req.body
        const owner = req.auth().userId

        // No restriction — owner can register multiple hotels
        // const hotel = await Hotel.create({ name, contact, address, city, owner })
        const hotel = await Hotel.create({ name, contact, address, city, owner, lat, lng })
        await User.findByIdAndUpdate(owner, { role: "hotelOwner" })
        res.json({ success: true, message: "Hotel registered successfully", hotel })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

// GET /api/hotels/owner - Get all hotels owned by the logged in user
export const getOwnerHotels = async (req, res) => {
    try {
        const owner = req.auth().userId
        const hotels = await Hotel.find({ owner }).sort({ createdAt: -1 })
        res.json({ success: true, hotels })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

// GET /api/hotels - Get all hotels (public)
// export const getAllHotels = async (req, res) => {
//     try {
//         const hotels = await Hotel.find().populate('owner', 'image').sort({ createdAt: -1 })
//         res.json({ success: true, hotels })
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message })
//     }
// }
export const getAllHotels = async (req, res) => {
    try {
        const hotels = await Hotel.find().populate('owner', 'image').sort({ createdAt: -1 })
        const Room = (await import('../models/Room.js')).default
        const hotelIds = hotels.map(h => h._id)
        const rooms = await Room.find({ hotel: { $in: hotelIds }, isAvailable: true })
        const hotelsWithCount = hotels.map(h => ({
            ...h._doc,
            roomCount: rooms.filter(r => r.hotel.toString() === h._id.toString()).length
        }))
        res.json({ success: true, hotels: hotelsWithCount })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}
// DELETE /api/hotels/:id
export const deleteHotel = async (req, res) => {
    try {
        const { id } = req.params
        await Hotel.findByIdAndDelete(id)
        res.json({ success: true, message: "Hotel deleted successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

// PUT /api/hotels/:id - Update hotel details
export const updateHotel = async (req, res) => {
    try {
        const { id } = req.params
        const { name, contact, address, city, lat, lng } = req.body
        const owner = req.auth().userId

        const hotel = await Hotel.findOne({ _id: id, owner })
        if (!hotel) return res.json({ success: false, message: "Hotel not found" })

        const updated = await Hotel.findByIdAndUpdate(id, {
            name, contact, address, city, lat, lng
        }, { new: true })

        res.json({ success: true, message: "Hotel updated successfully", hotel: updated })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}
