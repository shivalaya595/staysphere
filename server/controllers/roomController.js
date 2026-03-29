// import Hotel from "../models/Hotel.js"
// // import { v2 as cloudinary } from "cloudinary"
// import Room from "../models/Room.js"
// import cloudinary from "../configs/cloudinary.js"

// export const createRoom = async (req, res) => {
//     try {

//         const { roomType, pricePerNight, amenities } = req.body
//         const hotel = await Hotel.findOne({ owner: req.auth().userId }) 

//         if (!hotel) return res.json({ success: false, message: "No Hotel found" })

//         // upload image to cloudinary
//         const uploadImages = req.files.map(async (file) => {
//             const response = await cloudinary.uploader.upload(file.path)
//             return response.secure_url
//         })

//         // wait for all uploads to complete
//         const images = await Promise.all(uploadImages)

//         await Room.create({
//             hotel: hotel._id,
//             roomType,
//             pricePerNight: +pricePerNight,
//             amenities: JSON.parse(amenities),
//             images,
//         })
//         res.json({ success: true, message: "Room created successfully" })

//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }

// // api to get all rooms
// export const getRooms = async (req, res) => {
//     try {
//         const rooms = await Room.find({ isAvailable: true }).populate({
//             path: 'hotel',
//             populate: {
//                 path: 'owner',
//                 select: 'image'
//             }
//         }).sort({ createdAt: -1 })
//         res.json({ success: true, rooms })
//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }

// // api to get all rooms for a specific hotel
// export const getOwnerRooms = async (req, res) => {
//     try {
//         const hotelData = await Hotel.findOne({ owner: req.auth().userId })
//         const rooms = await Room.find({ hotel: hotelData._id.toString() }).populate("hotel");
//         res.json({ success: true, rooms })
//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }

// // api to toggle availabilty of a room
// export const toggleRoomAvailability = async (req, res) => {
//     try {
//         const { roomId } = req.body
//         const roomData = await Room.findById(roomId)
//         roomData.isAvailable = !roomData.isAvailable
//         await roomData.save()
//         res.json({ success: true, message: "room availabilty updated" })
//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }


// export const updateRoom = async (req, res) => {
//     try {
//         const { id } = req.params
//         const { roomType, pricePerNight, amenities } = req.body

//         const updateData = {
//             roomType,
//             pricePerNight: +pricePerNight,
//             amenities: JSON.parse(amenities),
//         }

//         // upload new images to cloudinary if provided
//         if (req.files && req.files.length > 0) {
//             const uploadImages = req.files.map(async (file) => {
//                 const response = await cloudinary.uploader.upload(file.path)
//                 return response.secure_url
//             })
//             updateData.images = await Promise.all(uploadImages)
//         }

//         const updatedRoom = await Room.findByIdAndUpdate(id, updateData, { new: true })

//         if (!updatedRoom) {
//             return res.status(404).json({ success: false, message: "Room not found" })
//         }

//         res.json({ success: true, message: "Room updated successfully", room: updatedRoom })

//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message })
//     }
// }


// // Delete Room
// export const deleteRoom = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const deletedRoom = await Room.findByIdAndDelete(id);

//     if (!deletedRoom) {
//       return res.status(404).json({ success: false, message: "Room not found" });
//     }

//     res.json({ success: true, message: "Room deleted successfully" });

//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
import Hotel from "../models/Hotel.js"
import Room from "../models/Room.js"
import cloudinary from "../configs/cloudinary.js"

export const createRoom = async (req, res) => {
    try {
        // const { roomType, pricePerNight, amenities, hotelId } = req.body
        const { roomType, pricePerNight, amenities, hotelId, description } = req.body

        // If hotelId provided use it, otherwise find first hotel of owner
        let hotel
        if (hotelId) {
            hotel = await Hotel.findById(hotelId)
        } else {
            hotel = await Hotel.findOne({ owner: req.auth().userId })
        }

        if (!hotel) return res.json({ success: false, message: "No Hotel found" })

        const uploadImages = req.files.map(async (file) => {
            const response = await cloudinary.uploader.upload(file.path)
            return response.secure_url
        })
        const images = await Promise.all(uploadImages)

        // await Room.create({
        //     hotel: hotel._id,
        //     roomType,
        //     pricePerNight: +pricePerNight,
        //     amenities: JSON.parse(amenities),
        //     images,
        // })
        await Room.create({
            hotel: hotel._id,
            roomType,
            pricePerNight: +pricePerNight,
            amenities: JSON.parse(amenities),
            images,
            description: description || '',
        })
        res.json({ success: true, message: "Room created successfully" })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Get all available rooms (public)
export const getRooms = async (req, res) => {
    try {
        const rooms = await Room.find({ isAvailable: true }).populate({
            path: 'hotel',
            populate: { path: 'owner', select: 'image' }
        }).sort({ createdAt: -1 })
        res.json({ success: true, rooms })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Get rooms for a specific hotel (owner)
export const getOwnerRooms = async (req, res) => {
    try {
        const { hotelId } = req.query
        let hotelFilter = {}

        if (hotelId) {
            hotelFilter = { hotel: hotelId }
        } else {
            // fallback: get all rooms across all owner hotels
            const hotels = await Hotel.find({ owner: req.auth().userId })
            const hotelIds = hotels.map(h => h._id)
            hotelFilter = { hotel: { $in: hotelIds } }
        }

        const rooms = await Room.find(hotelFilter).populate("hotel")
        res.json({ success: true, rooms })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Get rooms by hotel ID (public)
export const getRoomsByHotel = async (req, res) => {
    try {
        const { hotelId } = req.params
        const rooms = await Room.find({ hotel: hotelId, isAvailable: true }).populate({
            path: 'hotel',
            populate: { path: 'owner', select: 'image' }
        })
        res.json({ success: true, rooms })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const toggleRoomAvailability = async (req, res) => {
    try {
        const { roomId } = req.body
        const roomData = await Room.findById(roomId)
        roomData.isAvailable = !roomData.isAvailable
        await roomData.save()
        res.json({ success: true, message: "Room availability updated" })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const updateRoom = async (req, res) => {
    try {
        const { id } = req.params
        // const { roomType, pricePerNight, amenities } = req.body
        const { roomType, pricePerNight, amenities, description } = req.body

        // const updateData = {
        //     roomType,
        //     pricePerNight: +pricePerNight,
        //     amenities: JSON.parse(amenities),
        // }
        const updateData = {
            roomType,
            pricePerNight: +pricePerNight,
            amenities: JSON.parse(amenities),
            description: description || '',
        }

        if (req.files && req.files.length > 0) {
            const uploadImages = req.files.map(async (file) => {
                const response = await cloudinary.uploader.upload(file.path)
                return response.secure_url
            })
            updateData.images = await Promise.all(uploadImages)
        }

        const updatedRoom = await Room.findByIdAndUpdate(id, updateData, { new: true })
        if (!updatedRoom) return res.status(404).json({ success: false, message: "Room not found" })

        res.json({ success: true, message: "Room updated successfully", room: updatedRoom })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const deleteRoom = async (req, res) => {
    try {
        const { id } = req.params
        const deletedRoom = await Room.findByIdAndDelete(id)
        if (!deletedRoom) return res.status(404).json({ success: false, message: "Room not found" })
        res.json({ success: true, message: "Room deleted successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const getRoomById = async (req, res) => {
    try {
        const room = await Room.findById(req.params.id).populate({
            path: 'hotel',
            populate: { path: 'owner', select: 'image' }
        })
        if (!room) return res.json({ success: false, message: "Room not found" })
        res.json({ success: true, room })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}