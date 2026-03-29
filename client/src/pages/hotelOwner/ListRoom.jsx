// // import React, { useState } from 'react'
// // import Title from '../../components/Title'
// // import { useAppContext } from '../../context/AppContext'
// // import toast from 'react-hot-toast'
// // import { useEffect } from 'react'

// // const ListRoom = () => {
// //     const [rooms, setRooms] = useState([])
// //     const { axios, getToken, user, currency } = useAppContext()

// //     //fetch rooms of the hotel Owner

// //     const fetchRooms = async () => {
// //         try {
// //             const { data } = await axios.get('/api/rooms/owner', { headers: { Authorization: `Bearer ${await getToken()}` } })
// //             if (data.success) {
// //                 setRooms(data.rooms)
// //             } else {
// //                 toast.error(data.message)
// //             }
// //         } catch (error) {
// //             toast.error(error.message)
// //         }
// //     }

// //     // toggle availablility of room 
// //     const toggleAvailability = async (roomId) => {
// //         const { data } = await axios.post('/api/rooms/toggle-availability', { roomId }, { headers: { Authorization: `Bearer ${await getToken()}` } })
// //         if (data.success) {
// //             toast.success(data.message)
// //             fetchRooms()
// //         } else {
// //             toast.error(data.message)
// //         }
// //     }

// //     const handleDelete = async (roomId) => {
// //         try {
// //             const confirmDelete = window.confirm("Are you sure you want to delete this room?");
// //             if (!confirmDelete) return;

// //             const { data } = await axios.delete(
// //                 `/api/rooms/delete/${roomId}`,
// //                 { headers: { Authorization: `Bearer ${await getToken()}` } }
// //             );

// //             if (data.success) {
// //                 toast.success("Room deleted successfully");
// //                 fetchRooms();
// //             } else {
// //                 toast.error(data.message);
// //             }
// //         } catch (error) {
// //             toast.error(error.message);
// //         }
// //     };
// //     const handleUpdate = async (roomId) => {
// //         try {
// //             const newPrice = prompt("Enter new price per night:");
// //             if (!newPrice || isNaN(newPrice) || Number(newPrice) <= 0) {
// //                 toast.error("Enter a valid price");
// //                 return;
// //             }

// //             const { data } = await axios.put(
// //                 `/api/rooms/update/${roomId}`,
// //                 { pricePerNight: Number(newPrice) },
// //                 { headers: { Authorization: `Bearer ${await getToken()}` } }
// //             );

// //             if (data.success) {
// //                 toast.success("Room updated successfully");
// //                 fetchRooms();
// //             } else {
// //                 toast.error(data.message);
// //             }
// //         } catch (error) {
// //             toast.error(error.message);
// //         }
// //     };

// //     useEffect(() => {
// //         if (user) {
// //             fetchRooms()
// //         }
// //     }, [user])

// //     return (
// //         <div>
// //             <Title align='left' font='outfit' title='Room Listings' subTitle='View, edit, or manage all listed rooms. Keep the information uo-to-date to provide the best experience for users.' />
// //             <p className='text-gray-500 mt-8'>All Rooms</p>
// //             <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3'>
// //                 <table className='w-full '>
// //                     <thead className='bg-gray-50'>
// //                         <tr>
// //                             <th className='py-3 px-4 text-gray-800 font-medium'>Name</th>
// //                             <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Facility</th>
// //                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Price / Night</th>
// //                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Actions</th>
// //                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Update</th>
// //                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Delete</th>
// //                         </tr>
// //                     </thead>
// //                     <tbody className='text-sm'>
// //                         {
// //                             rooms.map((item, index) => (
// //                                 <tr key={index} >
// //                                     <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
// //                                         {item.roomType}
// //                                     </td>
// //                                     <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
// //                                         {item.amenities.join(',')}
// //                                     </td>
// //                                     <td className='py-3 px-4 text-gray-700 border-t border-gray-300 '>
// //                                         {currency} {item.pricePerNight}
// //                                     </td>
// //                                     <td className='py-3 px-4 border-t border-gray-300 text-sm text-red-500 text-center '>
// //                                         <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
// //                                             <input onChange={() => toggleAvailability(item._id)} type='checkbox' className='sr-only peer' checked={item.isAvailable} />
// //                                             <div className='w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200'></div>
// //                                             <span className='dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5'></span>
// //                                         </label>
// //                                         {/* Update Button */}

// //                                     </td>
// //                                     <td className='py-3 px-4 border-t border-gray-300 text-sm text-red-500 text-center '>
// //                                         <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
// //                                             <button
// //                                                 onClick={() => handleUpdate(item._id)}
// //                                                 className='bg-red-500 text-white px-3 py-1 rounded text-xs'
// //                                             >
// //                                                 Edit
// //                                             </button>
// //                                         </label>
// //                                         {/* Update Button */}

// //                                     </td>
// //                                     <td className='py-3 px-4 border-t border-gray-300 text-sm text-red-500 text-center '>
// //                                         <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
// //                                             <button
// //                                                 onClick={() => handleDelete(item._id)}
// //                                                 className='bg-red-500 text-white px-3 py-1 rounded text-xs'
// //                                             >
// //                                                 Delete
// //                                             </button>
// //                                         </label>
// //                                     </td>

// //                                 </tr>
// //                             ))
// //                         }

// //                     </tbody>
// //                 </table>
// //             </div>
// //         </div>
// //     )
// // }

// // export default ListRoom

// import React, { useState, useEffect } from 'react'
// import Title from '../../components/Title'
// import { assets } from '../../assets/assets'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const ListRoom = () => {
//     const [rooms, setRooms] = useState([])
//     const [editingRoom, setEditingRoom] = useState(null)
//     const [inputs, setInputs] = useState({
//         roomType: '',
//         pricePerNight: 0,
//         amenities: {
//             'Free Wifi': false,
//             'Free Breakfast': false,
//             'Room Service': false,
//             'Mountain View': false,
//             'Pool Access': false,
//         }
//     })
//     const [images, setImages] = useState({ 1: null, 2: null, 3: null, 4: null })
//     const [loading, setLoading] = useState(false)
//     const { axios, getToken, user, currency } = useAppContext()

//     const fetchRooms = async () => {
//         try {
//             const { data } = await axios.get('/api/rooms/owner', { headers: { Authorization: `Bearer ${await getToken()}` } })
//             if (data.success) setRooms(data.rooms)
//             else toast.error(data.message)
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     const toggleAvailability = async (roomId) => {
//         const { data } = await axios.post('/api/rooms/toggle-availability', { roomId }, { headers: { Authorization: `Bearer ${await getToken()}` } })
//         if (data.success) { toast.success(data.message); fetchRooms() }
//         else toast.error(data.message)
//     }

//     const handleDelete = async (roomId) => {
//         if (!window.confirm("Are you sure you want to delete this room?")) return
//         try {
//             const { data } = await axios.delete(`/api/rooms/delete/${roomId}`, { headers: { Authorization: `Bearer ${await getToken()}` } })
//             if (data.success) { toast.success("Room deleted successfully"); fetchRooms() }
//             else toast.error(data.message)
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     const handleEditClick = (room) => {
//         setEditingRoom(room._id)
//         const amenitiesState = {
//             'Free Wifi': false,
//             'Free Breakfast': false,
//             'Room Service': false,
//             'Mountain View': false,
//             'Pool Access': false,
//         }
//         room.amenities.forEach(a => { if (amenitiesState.hasOwnProperty(a)) amenitiesState[a] = true })
//         setInputs({
//             roomType: room.roomType,
//             pricePerNight: room.pricePerNight,
//             amenities: amenitiesState
//         })
//         setImages({ 1: null, 2: null, 3: null, 4: null })
//     }

//     const handleUpdate = async (e) => {
//         e.preventDefault()
//         setLoading(true)
//         try {
//             const formData = new FormData()
//             formData.append('roomType', inputs.roomType)
//             formData.append('pricePerNight', inputs.pricePerNight)
//             const amenities = Object.keys(inputs.amenities).filter(k => inputs.amenities[k])
//             formData.append('amenities', JSON.stringify(amenities))
//             Object.keys(images).forEach(key => { images[key] && formData.append('images', images[key]) })

//             const { data } = await axios.put(`/api/rooms/update/${editingRoom}`, formData, {
//                 headers: { Authorization: `Bearer ${await getToken()}` }
//             })
//             if (data.success) {
//                 toast.success("Room updated successfully")
//                 setEditingRoom(null)
//                 fetchRooms()
//             } else toast.error(data.message)
//         } catch (error) {
//             toast.error(error.message)
//         } finally {
//             setLoading(false)
//         }
//     }

//     useEffect(() => { if (user) fetchRooms() }, [user])

//     return (
//         <div>
//             <Title align='left' font='outfit' title='Room Listings' subTitle='View, edit, or manage all listed rooms. Keep the information up-to-date to provide the best experience for users.' />

//             <p className='text-gray-500 mt-8'>All Rooms</p>
//             <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3'>
//                 <table className='w-full'>
//                     <thead className='bg-gray-50'>
//                         <tr>
//                             <th className='py-3 px-4 text-gray-800 font-medium'>Name</th>
//                             <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Facility</th>
//                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Price / Night</th>
//                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Available</th>
//                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Edit</th>
//                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Delete</th>
//                         </tr>
//                     </thead>
//                     <tbody className='text-sm'>
//                         {rooms.map((item, index) => (
//                             <tr key={index}>
//                                 <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.roomType}</td>
//                                 <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.amenities.join(', ')}</td>
//                                 <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>{currency} {item.pricePerNight}</td>
//                                 <td className='py-3 px-4 border-t border-gray-300 text-center'>
//                                     <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
//                                         <input onChange={() => toggleAvailability(item._id)} type='checkbox' className='sr-only peer' checked={item.isAvailable} readOnly />
//                                         <div className='w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200'></div>
//                                         <span className='dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5'></span>
//                                     </label>
//                                 </td>
//                                 <td className='py-3 px-4 border-t border-gray-300 text-center'>
//                                     <button onClick={() => handleEditClick(item)} className='bg-blue-500 text-white px-3 py-1 rounded text-xs'>
//                                         Edit
//                                     </button>
//                                 </td>
//                                 <td className='py-3 px-4 border-t border-gray-300 text-center'>
//                                     <button onClick={() => handleDelete(item._id)} className='bg-red-500 text-white px-3 py-1 rounded text-xs'>
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//             {/* Edit Form - shown when editing */}
//             {editingRoom && (
//                 <form onSubmit={handleUpdate} className='mt-10'>
//                     <Title align='left' font='outfit' title='Edit Room' subTitle='Update the room details below and save changes.' />

//                     {/* Images */}
//                     <p className='text-gray-800 mt-10'>Images <span className='text-xs text-gray-400'>(leave empty to keep existing images)</span></p>
//                     <div className='grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap'>
//                         {Object.keys(images).map((key) => (
//                             <label htmlFor={`editRoomImages${key}`} key={key}>
//                                 <img
//                                     src={images[key] ? URL.createObjectURL(images[key]) : assets.uploadArea}
//                                     alt=""
//                                     className='max-h-13 cursor-pointer opacity-80'
//                                 />
//                                 <input type='file' accept='image/*' id={`editRoomImages${key}`} hidden onChange={e => setImages({ ...images, [key]: e.target.files[0] })} />
//                             </label>
//                         ))}
//                     </div>

//                     <div className='w-full flex max-sm:flex-col sm:gap-4 mt-4'>
//                         <div className='flex-1 max-w-48'>
//                             <p className='text-gray-800 mt-4'>Room Type</p>
//                             <select value={inputs.roomType} className='border opacity-70 border-gray-300 mt-1 rounded p-2 w-full' onChange={e => setInputs({ ...inputs, roomType: e.target.value })}>
//                                 <option value="">Select Room Type</option>
//                                 <option value="Single Bed">Single Bed</option>
//                                 <option value="Double Bed">Double Bed</option>
//                                 <option value="Luxury Room">Luxury Room</option>
//                                 <option value="Family Suite">Family Suite</option>
//                             </select>
//                         </div>
//                         <div>
//                             <p className='mt-4 text-gray-800'>Price <span className='text-xs'>/night</span></p>
//                             <input
//                                 type="number"
//                                 placeholder='0'
//                                 className='border border-gray-300 mt-1 rounded p-2 w-24'
//                                 value={inputs.pricePerNight}
//                                 onChange={e => setInputs({ ...inputs, pricePerNight: e.target.value })}
//                             />
//                         </div>
//                     </div>

//                     <p className='text-gray-800 mt-4'>Amenities</p>
//                     <div className='flex flex-col flex-wrap mt-1 text-gray-400 max-w-sm'>
//                         {Object.keys(inputs.amenities).map((amenity, index) => (
//                             <div key={index}>
//                                 <input
//                                     type="checkbox"
//                                     id={`editAmenities${index + 1}`}
//                                     checked={inputs.amenities[amenity]}
//                                     onChange={() => setInputs({ ...inputs, amenities: { ...inputs.amenities, [amenity]: !inputs.amenities[amenity] } })}
//                                 />
//                                 <label htmlFor={`editAmenities${index + 1}`}> {amenity}</label>
//                             </div>
//                         ))}
//                     </div>

//                     <div className='flex gap-4 mt-8'>
//                         <button type='submit' className='bg-primary text-white px-8 py-2 rounded cursor-pointer' disabled={loading}>
//                             {loading ? 'Saving...' : 'Save Changes'}
//                         </button>
//                         <button type='button' onClick={() => setEditingRoom(null)} className='border border-gray-300 text-gray-600 px-8 py-2 rounded cursor-pointer'>
//                             Cancel
//                         </button>
//                     </div>
//                 </form>
//             )}
//         </div>
//     )
// }

// export default ListRoom

import React, { useState, useEffect } from 'react'
import Title from '../../components/Title'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const ListRoom = () => {
    const [hotels, setHotels] = useState([])
    const [selectedHotel, setSelectedHotel] = useState(null)
    const [rooms, setRooms] = useState([])
    const [editingRoom, setEditingRoom] = useState(null)
    const [inputs, setInputs] = useState({
        roomType: '',
        pricePerNight: 0,
        amenities: {
            'Free Wifi': false,
            'Free Breakfast': false,
            'Room Service': false,
            'Mountain View': false,
            'Pool Access': false,
        }
    })
    const [images, setImages] = useState({ 1: null, 2: null, 3: null, 4: null })
    const [loading, setLoading] = useState(false)
    const { axios, getToken, user, currency } = useAppContext()

    const fetchOwnerHotels = async () => {
        try {
            const { data } = await axios.get('/api/hotels/owner', { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                setHotels(data.hotels)
                if (data.hotels.length > 0) setSelectedHotel(data.hotels[0])
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const fetchRooms = async (hotelId) => {
        try {
            const url = hotelId ? `/api/rooms/owner?hotelId=${hotelId}` : '/api/rooms/owner'
            const { data } = await axios.get(url, { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) setRooms(data.rooms)
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    const toggleAvailability = async (roomId) => {
        const { data } = await axios.post('/api/rooms/toggle-availability', { roomId }, { headers: { Authorization: `Bearer ${await getToken()}` } })
        if (data.success) { toast.success(data.message); fetchRooms(selectedHotel?._id) }
        else toast.error(data.message)
    }

    const handleDelete = async (roomId) => {
        if (!window.confirm("Are you sure you want to delete this room?")) return
        try {
            const { data } = await axios.delete(`/api/rooms/delete/${roomId}`, { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) { toast.success("Room deleted successfully"); fetchRooms(selectedHotel?._id) }
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    const handleEditClick = (room) => {
        setEditingRoom(room._id)
        const amenitiesState = {
            'Free Wifi': false, 'Free Breakfast': false,
            'Room Service': false, 'Mountain View': false, 'Pool Access': false,
        }
        room.amenities.forEach(a => { if (amenitiesState.hasOwnProperty(a)) amenitiesState[a] = true })
        setInputs({ roomType: room.roomType, pricePerNight: room.pricePerNight, amenities: amenitiesState })
        setImages({ 1: null, 2: null, 3: null, 4: null })
    }

    const handleUpdate = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const formData = new FormData()
            formData.append('roomType', inputs.roomType)
            formData.append('pricePerNight', inputs.pricePerNight)
            const amenities = Object.keys(inputs.amenities).filter(k => inputs.amenities[k])
            formData.append('amenities', JSON.stringify(amenities))
            Object.keys(images).forEach(key => { images[key] && formData.append('images', images[key]) })

            const { data } = await axios.put(`/api/rooms/update/${editingRoom}`, formData, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success("Room updated successfully")
                setEditingRoom(null)
                fetchRooms(selectedHotel?._id)
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { if (user) fetchOwnerHotels() }, [user])
    useEffect(() => { if (selectedHotel) fetchRooms(selectedHotel._id) }, [selectedHotel])

    return (
        <div>
            <Title align='left' font='outfit' title='Room Listings' subTitle='Select a hotel to view and manage its rooms.' />

            {/* Hotel Selector */}
            <div className='flex gap-3 mt-6 flex-wrap'>
                {hotels.map(hotel => (
                    <button
                        key={hotel._id}
                        onClick={() => { setSelectedHotel(hotel); setEditingRoom(null) }}
                        className={`px-4 py-2 rounded-full text-sm border transition-colors ${selectedHotel?._id === hotel._id ? 'bg-primary text-white border-primary' : 'text-gray-600 border-gray-300 hover:border-primary'}`}
                    >
                        {hotel.name}
                    </button>
                ))}
            </div>

            {/* Selected Hotel Info */}
            {selectedHotel && (
                <div className='mt-4 mb-2 p-3 bg-blue-50 border border-blue-100 rounded-lg'>
                    <p className='text-blue-700 font-medium text-sm'>{selectedHotel.name}</p>
                    <p className='text-blue-400 text-xs'>{selectedHotel.city} • {selectedHotel.address}</p>
                </div>
            )}

            <p className='text-gray-500 mt-4'>Rooms in {selectedHotel?.name || '...'}</p>
            <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3'>
                <table className='w-full'>
                    <thead className='bg-gray-50'>
                        <tr>
                            <th className='py-3 px-4 text-gray-800 font-medium'>ID</th>
                            <th className='py-3 px-4 text-gray-800 font-medium'>Room Type</th>
                            <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Facility</th>
                            <th className='py-3 px-4 text-gray-800 font-medium text-center'>Price / Night</th>
                            <th className='py-3 px-4 text-gray-800 font-medium text-center'>Available</th>
                            <th className='py-3 px-4 text-gray-800 font-medium text-center'>Edit</th>
                            <th className='py-3 px-4 text-gray-800 font-medium text-center'>Delete</th>
                        </tr>
                    </thead>
                    <tbody className='text-sm'>
                        {rooms.length === 0 ? (
                            <tr>
                                <td colSpan={6} className='py-6 text-center text-gray-400'>No rooms added for this hotel yet</td>
                            </tr>
                        ) : rooms.map((item, index) => (
                            <tr key={index}>
                                {/* <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.roomType}</td> */}
                                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-xs text-gray-400'>#{item._id.slice(-5).toUpperCase()}</td>
                                <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.roomType}</td>
                                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.amenities.join(', ')}</td>
                                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>{currency} {item.pricePerNight}</td>
                                <td className='py-3 px-4 border-t border-gray-300 text-center'>
                                    <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                                        <input onChange={() => toggleAvailability(item._id)} type='checkbox' className='sr-only peer' checked={item.isAvailable} readOnly />
                                        <div className='w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200'></div>
                                        <span className='dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5'></span>
                                    </label>
                                </td>
                                <td className='py-3 px-4 border-t border-gray-300 text-center'>
                                    <button onClick={() => handleEditClick(item)} className='bg-blue-500 text-white px-3 py-1 rounded text-xs'>Edit</button>
                                </td>
                                <td className='py-3 px-4 border-t border-gray-300 text-center'>
                                    <button onClick={() => handleDelete(item._id)} className='bg-red-500 text-white px-3 py-1 rounded text-xs'>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Edit Form */}
            {editingRoom && (
                <form onSubmit={handleUpdate} className='mt-10'>
                    <Title align='left' font='outfit' title='Edit Room' subTitle='Update the room details below and save changes.' />
                    <p className='text-gray-800 mt-10'>Images <span className='text-xs text-gray-400'>(leave empty to keep existing images)</span></p>
                    <div className='grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap'>
                        {Object.keys(images).map((key) => (
                            <label htmlFor={`editRoomImages${key}`} key={key}>
                                <img src={images[key] ? URL.createObjectURL(images[key]) : assets.uploadArea} alt="" className='max-h-13 cursor-pointer opacity-80' />
                                <input type='file' accept='image/*' id={`editRoomImages${key}`} hidden onChange={e => setImages({ ...images, [key]: e.target.files[0] })} />
                            </label>
                        ))}
                    </div>
                    <div className='w-full flex max-sm:flex-col sm:gap-4 mt-4'>
                        <div className='flex-1 max-w-48'>
                            <p className='text-gray-800 mt-4'>Room Type</p>
                            <select value={inputs.roomType} className='border opacity-70 border-gray-300 mt-1 rounded p-2 w-full' onChange={e => setInputs({ ...inputs, roomType: e.target.value })}>
                                <option value="">Select Room Type</option>
                                <option value="Single Bed">Single Bed</option>
                                <option value="Double Bed">Double Bed</option>
                                <option value="Luxury Room">Luxury Room</option>
                                <option value="Family Suite">Family Suite</option>
                            </select>
                        </div>
                        <div>
                            <p className='mt-4 text-gray-800'>Price <span className='text-xs'>/night</span></p>
                            <input type="number" placeholder='0' className='border border-gray-300 mt-1 rounded p-2 w-24' value={inputs.pricePerNight} onChange={e => setInputs({ ...inputs, pricePerNight: e.target.value })} />
                        </div>
                    </div>
                    <p className='text-gray-800 mt-4'>Amenities</p>
                    <div className='flex flex-col flex-wrap mt-1 text-gray-400 max-w-sm'>
                        {Object.keys(inputs.amenities).map((amenity, index) => (
                            <div key={index}>
                                <input type="checkbox" id={`editAmenities${index + 1}`} checked={inputs.amenities[amenity]} onChange={() => setInputs({ ...inputs, amenities: { ...inputs.amenities, [amenity]: !inputs.amenities[amenity] } })} />
                                <label htmlFor={`editAmenities${index + 1}`}> {amenity}</label>
                            </div>
                        ))}
                    </div>
                    <div className='flex gap-4 mt-8'>
                        <button type='submit' className='bg-primary text-white px-8 py-2 rounded cursor-pointer' disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
                        <button type='button' onClick={() => setEditingRoom(null)} className='border border-gray-300 text-gray-600 px-8 py-2 rounded cursor-pointer'>Cancel</button>
                    </div>
                </form>
            )}
        </div>
    )
}

export default ListRoom

