// import mongoose from "mongoose";

// const hotelSchema = new mongoose.Schema({
//     name:{
//         type:String,
//         required:true
//     },
//     address:{
//         type:String,
//         required:true
//     },
//     contact:{
//         type:String,
//         required:true
//     },
//     owner:{
//         type:String,
//         required:true,
//         ref:"User"
//     },
//     city:{
//         type:String,
//         required:true
//     },
// },{timestamps:true})

// const Hotel=mongoose.model("Hotel",hotelSchema)

// export default Hotel

import mongoose from "mongoose"

const hotelSchema = new mongoose.Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    contact: { type: String, required: true },
    owner: { type: String, required: true, ref: "User" },
    city: { type: String, required: true },
    avgRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    lat: { type: Number, default: null },
    lng: { type: Number, default: null }
}, { timestamps: true })

const Hotel = mongoose.model("Hotel", hotelSchema)
export default Hotel