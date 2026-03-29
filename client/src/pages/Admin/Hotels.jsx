// import React, { useEffect, useState } from 'react'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const AdminHotels = () => {
//     const { axios, getToken } = useAppContext()
//     const [hotels, setHotels] = useState([])
//     const [loading, setLoading] = useState(true)
//     const [search, setSearch] = useState('')

//     const fetchHotels = async () => {
//         try {
//             const { data } = await axios.get('/api/admin/hotels', {
//                 headers: { Authorization: `Bearer ${await getToken()}` }
//             })
//             if (data.success) setHotels(data.hotels)
//             else toast.error(data.message)
//         } catch (error) {
//             toast.error(error.message)
//         } finally {
//             setLoading(false)
//         }
//     }

//     const handleDelete = async (id) => {
//         if (!window.confirm('Delete this hotel and all its rooms? This cannot be undone.')) return
//         try {
//             const { data } = await axios.delete(`/api/admin/hotels/${id}`, {
//                 headers: { Authorization: `Bearer ${await getToken()}` }
//             })
//             if (data.success) {
//                 toast.success(data.message)
//                 fetchHotels()
//             } else toast.error(data.message)
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     useEffect(() => { fetchHotels() }, [])

//     const filtered = hotels.filter(h =>
//         h.name?.toLowerCase().includes(search.toLowerCase()) ||
//         h.city?.toLowerCase().includes(search.toLowerCase())
//     )

//     return (
//         <div>
//             <div className='mb-6'>
//                 <h1 className='text-2xl font-bold text-gray-800'>Manage Hotels</h1>
//                 <p className='text-gray-500 text-sm mt-1'>View and manage all registered hotels on the platform</p>
//             </div>

//             <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
//                 <div className='flex items-center justify-between mb-4'>
//                     <input
//                         type='text'
//                         placeholder='Search by name or city...'
//                         value={search}
//                         onChange={e => setSearch(e.target.value)}
//                         className='border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-indigo-400 w-64'
//                     />
//                     <span className='text-sm text-gray-400'>{filtered.length} hotels</span>
//                 </div>

//                 {loading ? (
//                     <div className='text-center py-12 text-gray-400'>Loading hotels...</div>
//                 ) : (
//                     <div className='overflow-x-auto'>
//                         <table className='w-full text-sm text-left'>
//                             <thead>
//                                 <tr className='border-b border-gray-100'>
//                                     <th className='py-3 px-3 text-gray-500 font-medium'>Hotel Name</th>
//                                     <th className='py-3 px-3 text-gray-500 font-medium'>City</th>
//                                     <th className='py-3 px-3 text-gray-500 font-medium'>Owner</th>
//                                     <th className='py-3 px-3 text-gray-500 font-medium'>Contact</th>
//                                     <th className='py-3 px-3 text-gray-500 font-medium'>Registered</th>
//                                     <th className='py-3 px-3 text-gray-500 font-medium text-center'>Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {filtered.map((hotel) => (
//                                     <tr key={hotel._id} className='border-b border-gray-50 hover:bg-gray-50 transition-colors'>
//                                         <td className='py-3 px-3 font-medium text-gray-800'>{hotel.name}</td>
//                                         <td className='py-3 px-3 text-gray-500'>{hotel.city}</td>
//                                         <td className='py-3 px-3'>
//                                             <div className='flex items-center gap-2'>
//                                                 <img src={hotel.owner?.image} alt='' className='w-6 h-6 rounded-full object-cover' />
//                                                 <span className='text-gray-600'>{hotel.owner?.username}</span>
//                                             </div>
//                                         </td>
//                                         <td className='py-3 px-3 text-gray-500'>{hotel.contact}</td>
//                                         <td className='py-3 px-3 text-gray-400'>{new Date(hotel.createdAt).toLocaleDateString()}</td>
//                                         <td className='py-3 px-3 text-center'>
//                                             <button
//                                                 onClick={() => handleDelete(hotel._id)}
//                                                 className='text-xs px-3 py-1 bg-red-50 text-red-500 hover:bg-red-100 rounded-full transition-colors'
//                                             >
//                                                 Delete
//                                             </button>
//                                         </td>
//                                     </tr>
//                                 ))}
//                                 {filtered.length === 0 && (
//                                     <tr>
//                                         <td colSpan={6} className='py-12 text-center text-gray-400'>No hotels found</td>
//                                     </tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>
//         </div>
//     )
// }

// export default AdminHotels

import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AdminHotels = () => {
    const { axios, getToken, currency } = useAppContext()
    const [hotels, setHotels] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [expandedHotel, setExpandedHotel] = useState(null)
    const [hotelRooms, setHotelRooms] = useState({}) // { hotelId: [rooms] }
    const [roomsLoading, setRoomsLoading] = useState({})

    const fetchHotels = async () => {
        try {
            const { data } = await axios.get('/api/admin/hotels', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setHotels(data.hotels)
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const fetchRooms = async (hotelId) => {
        if (hotelRooms[hotelId]) return // already loaded
        setRoomsLoading(prev => ({ ...prev, [hotelId]: true }))
        try {
            const { data } = await axios.get(`/api/admin/hotels/${hotelId}/rooms`, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setHotelRooms(prev => ({ ...prev, [hotelId]: data.rooms }))
        } catch (error) {
            toast.error(error.message)
        } finally {
            setRoomsLoading(prev => ({ ...prev, [hotelId]: false }))
        }
    }

    const toggleHotel = (hotelId) => {
        if (expandedHotel === hotelId) {
            setExpandedHotel(null)
        } else {
            setExpandedHotel(hotelId)
            fetchRooms(hotelId)
        }
    }

    const handleDeleteHotel = async (id) => {
        if (!window.confirm('Delete this hotel and all its rooms?')) return
        try {
            const { data } = await axios.delete(`/api/admin/hotels/${id}`, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) { toast.success(data.message); fetchHotels() }
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => { fetchHotels() }, [])

    const filtered = hotels.filter(h =>
        h.name?.toLowerCase().includes(search.toLowerCase()) ||
        h.city?.toLowerCase().includes(search.toLowerCase())
    )

    const handleDeleteRoom = async (roomId, hotelId) => {
        if (!window.confirm('Delete this room?')) return
        try {
            const { data } = await axios.delete(`/api/admin/rooms/${roomId}`, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success(data.message)
                // Remove room from local state without refetching
                setHotelRooms(prev => ({
                    ...prev,
                    [hotelId]: prev[hotelId].filter(r => r._id !== roomId)
                }))
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <div>
            <div className='mb-6'>
                <h1 className='text-2xl font-bold text-gray-800'>Manage Hotels & Rooms</h1>
                <p className='text-gray-500 text-sm mt-1'>Click a hotel to view its rooms</p>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
                <div className='flex items-center justify-between mb-4'>
                    <input
                        type='text'
                        placeholder='Search by name or city...'
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className='border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-indigo-400 w-64'
                    />
                    <span className='text-sm text-gray-400'>{filtered.length} hotels</span>
                </div>

                {loading ? (
                    <div className='text-center py-12 text-gray-400'>Loading hotels...</div>
                ) : filtered.length === 0 ? (
                    <div className='text-center py-12 text-gray-400'>No hotels found</div>
                ) : (
                    <div className='space-y-3'>
                        {filtered.map(hotel => (
                            <div key={hotel._id} className='border border-gray-100 rounded-xl overflow-hidden'>

                                {/* Hotel Row */}
                                <div
                                    className='flex items-center justify-between px-4 py-4 cursor-pointer hover:bg-gray-50 transition-colors'
                                    onClick={() => toggleHotel(hotel._id)}
                                >
                                    <div className='flex items-center gap-4'>
                                        {/* Chevron */}
                                        <svg
                                            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${expandedHotel === hotel._id ? 'rotate-90' : ''}`}
                                            fill='none' stroke='currentColor' viewBox='0 0 24 24'
                                        >
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
                                        </svg>

                                        {/* Hotel info */}
                                        <div>
                                            <p className='font-semibold text-gray-800'>{hotel.name}</p>
                                            <div className='flex items-center gap-3 mt-0.5'>
                                                <span className='text-xs text-gray-400'>📍 {hotel.city}</span>
                                                <span className='text-xs text-gray-400'>📞 {hotel.contact}</span>
                                                <span className='text-xs text-gray-400'>🗓 {new Date(hotel.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='flex items-center gap-3'>
                                        {/* Owner */}
                                        <div className='flex items-center gap-2 mr-4'>
                                            <img src={hotel.owner?.image} alt='' className='w-6 h-6 rounded-full object-cover' />
                                            <span className='text-sm text-gray-500'>{hotel.owner?.username}</span>
                                        </div>

                                        {/* Room count badge */}
                                        <span className='text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full'>
                                            {hotelRooms[hotel._id]?.length ?? '...'} rooms
                                        </span>

                                        {/* Delete */}
                                        <button
                                            onClick={e => { e.stopPropagation(); handleDeleteHotel(hotel._id) }}
                                            className='text-xs px-3 py-1 bg-red-50 text-red-500 hover:bg-red-100 rounded-full transition-colors'
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>

                                {/* Rooms Panel */}
                                {expandedHotel === hotel._id && (
                                    <div className='border-t border-gray-100 bg-gray-50 px-6 py-4'>
                                        {roomsLoading[hotel._id] ? (
                                            <p className='text-sm text-gray-400 text-center py-4'>Loading rooms...</p>
                                        ) : hotelRooms[hotel._id]?.length === 0 ? (
                                            <p className='text-sm text-gray-400 text-center py-4'>No rooms added yet</p>
                                        ) : (
                                            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
                                                {hotelRooms[hotel._id]?.map(room => (
                                                    <div key={room._id} className='bg-white rounded-lg border border-gray-100 p-3 flex gap-3 shadow-sm'>
                                                        <img
                                                            src={room.images?.[0]}
                                                            alt={room.roomType}
                                                            className='w-16 h-16 object-cover rounded-lg flex-shrink-0'
                                                            onError={e => e.target.style.display = 'none'}
                                                        />
                                                        <div className='min-w-0'>
                                                            <p className='font-medium text-gray-800 text-sm'>{room.roomType}</p>
                                                            <p className='text-indigo-600 text-sm font-semibold'>{currency}{room.pricePerNight}/night</p>
                                                            <p className='text-xs text-gray-400 mt-0.5'>
                                                                Guests: {room.maxGuests} •{' '}
                                                                <span className={room.isAvailable ? 'text-green-500' : 'text-red-400'}>
                                                                    {room.isAvailable ? 'Available' : 'Unavailable'}
                                                                </span>
                                                            </p>
                                                            {room.amenities?.length > 0 && (
                                                                <p className='text-xs text-gray-400 truncate mt-0.5'>{room.amenities.join(', ')}</p>
                                                            )}
                                                            <button
                                                                onClick={() => handleDeleteRoom(room._id, hotel._id)}
                                                                className='text-xs px-2.5 py-1 mt-1 bg-red-50 text-red-500 hover:bg-red-100 rounded-full transition-colors border border-red-100'
                                                            >
                                                                Delete Room
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default AdminHotels