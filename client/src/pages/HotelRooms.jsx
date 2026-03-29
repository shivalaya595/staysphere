// import React, { useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import { useAppContext } from "../context/AppContext";
// import { assets, facilityIcons } from "../assets/assets";
// import StarRating from "../components/StarRating";
// import toast from 'react-hot-toast'

// const HotelRooms = () => {
//     const { hotelId } = useParams()
//     const { axios, navigate, currency, hotels } = useAppContext()
//     const [rooms, setRooms] = useState([])
//     const [hotel, setHotel] = useState(null)
//     const [loading, setLoading] = useState(true)

//     const fetchRooms = async () => {
//         try {
//             const { data } = await axios.get(`/api/rooms/hotel/${hotelId}`)
//             if (data.success) setRooms(data.rooms)
//             else toast.error(data.message)
//         } catch (error) {
//             toast.error(error.message)
//         } finally {
//             setLoading(false)
//         }
//     }

//     useEffect(() => {
//         const h = hotels.find(h => h._id === hotelId)
//         if (h) setHotel(h)
//         fetchRooms()
//     }, [hotelId, hotels])

//     if (loading) return <div className='flex items-center justify-center h-screen text-gray-400'>Loading rooms...</div>

//     return (
//         <div className='pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32 pb-20'>
//             {/* Hotel Info */}
//             {hotel && (
//                 <div className='mb-8'>
//                     <button onClick={() => navigate(-1)} className='flex items-center gap-2 text-gray-500 text-sm mb-4 hover:text-gray-800'>
//                         ← Back to Hotels
//                     </button>
//                     <h1 className='font-playfair text-4xl'>{hotel.name}</h1>
//                     <div className='flex items-center gap-1 text-gray-500 mt-2'>
//                         <img src={assets.locationIcon} alt="" className='h-4' />
//                         <span>{hotel.address}</span>
//                     </div>
//                     <div className='flex items-center mt-2'>
//                         <StarRating />
//                         <p className='ml-2 text-sm text-gray-400'>200+ reviews</p>
//                     </div>
//                     <div className='flex items-center gap-3 mt-3'>
//                         <a
//                             href={`https://wa.me/${hotel.contact}?text=Hi, I'm interested in a room at ${hotel.name}`}
//                             target='_blank'
//                             rel='noreferrer'
//                             className='px-4 py-2 rounded text-white bg-green-500 hover:bg-green-600 transition-all text-sm inline-block'
//                         >
//                             Contact on WhatsApp
//                         </a>
//                     </div>
//                 </div>
//             )}

//             {/* Rooms */}
//             <h2 className='text-xl font-medium text-gray-700 mb-6'>Available Rooms ({rooms.length})</h2>

//             {rooms.length === 0 ? (
//                 <div className='flex flex-col items-center justify-center py-20 text-gray-400'>
//                     <p className='text-xl'>No rooms available</p>
//                 </div>
//             ) : (
//                 <div className='flex flex-col gap-6'>
//                     {rooms.map(room => (
//                         <div key={room._id} className='flex flex-col md:flex-row items-start py-6 gap-6 border-b border-gray-200 last:border-0'>
//                             <img
//                                 onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }}
//                                 src={room.images[0]}
//                                 alt="room"
//                                 className='max-h-65 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer'
//                             />
//                             <div className='md:w-1/2 flex flex-col gap-2'>
//                                 <p className='text-gray-800 text-3xl font-playfair'>{room.roomType}</p>
//                                 <div className='flex flex-wrap items-center mt-3 mb-4 gap-4'>
//                                     {room.amenities.map((item, index) => (
//                                         <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100'>
//                                             <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
//                                             <p className='text-xs'>{item}</p>
//                                         </div>
//                                     ))}
//                                 </div>
//                                 <p className='text-xl font-medium'>{currency}{room.pricePerNight}/night</p>
//                                 <button
//                                     onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }}
//                                     className='mt-2 bg-primary text-white px-6 py-2.5 rounded-lg w-fit hover:bg-primary-dull transition-colors'
//                                 >
//                                     Book Now
//                                 </button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     )
// }

// export default HotelRooms

import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { assets, facilityIcons } from '../assets/assets'
import toast from 'react-hot-toast'
import HotelMap from '../components/HotelMap'

const StarInput = ({ value, onChange }) => (
    <div className='flex gap-1'>
        {[1, 2, 3, 4, 5].map(star => (
            <button key={star} type='button' onClick={() => onChange(star)}>
                <svg className={`w-7 h-7 ${star <= value ? 'text-yellow-400' : 'text-gray-300'}`} fill='currentColor' viewBox='0 0 20 20'>
                    <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                </svg>
            </button>
        ))}
    </div>
)

const StarDisplay = ({ value }) => (
    <div className='flex gap-0.5'>
        {[1, 2, 3, 4, 5].map(star => (
            <svg key={star} className={`w-4 h-4 ${star <= Math.round(value) ? 'text-yellow-400' : 'text-gray-300'}`} fill='currentColor' viewBox='0 0 20 20'>
                <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
            </svg>
        ))}
    </div>
)

const HotelRooms = () => {
    const { hotelId } = useParams()
    const { axios, navigate, currency, hotels, user, getToken } = useAppContext()
    const [rooms, setRooms] = useState([])
    const [hotel, setHotel] = useState(null)
    const [loading, setLoading] = useState(true)
    const [reviews, setReviews] = useState([])
    const [avgRating, setAvgRating] = useState(0)
    const [totalReviews, setTotalReviews] = useState(0)
    const [canReview, setCanReview] = useState(false)
    const [alreadyReviewed, setAlreadyReviewed] = useState(false)
    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const fetchRooms = async () => {
        try {
            const { data } = await axios.get(`/api/rooms/hotel/${hotelId}`)
            if (data.success) setRooms(data.rooms)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const fetchReviews = async () => {
        try {
            const { data } = await axios.get(`/api/reviews/${hotelId}`)
            if (data.success) {
                setReviews(data.reviews)
                setAvgRating(data.avgRating)
                setTotalReviews(data.totalReviews)
            }
        } catch (error) {
            console.log(error.message)
        }
    }

    const checkCanReview = async () => {
        if (!user) return
        try {
            const { data } = await axios.get(`/api/reviews/check/${hotelId}`, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                setCanReview(data.canReview)
                setAlreadyReviewed(data.alreadyReviewed)
            }
        } catch (error) {
            console.log(error.message)
        }
    }

    const submitReview = async (e) => {
        e.preventDefault()
        if (!comment.trim()) return toast.error("Please write a comment")
        setSubmitting(true)
        try {
            const { data } = await axios.post('/api/reviews', { hotelId, rating, comment }, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success(data.message)
                setComment('')
                setRating(5)
                setCanReview(false)
                setAlreadyReviewed(true)
                fetchReviews()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setSubmitting(false)
        }
    }

    useEffect(() => {
        const h = hotels.find(h => h._id === hotelId)
        if (h) setHotel(h)
        fetchRooms()
        fetchReviews()
    }, [hotelId, hotels])

    useEffect(() => { checkCanReview() }, [user, hotelId])

    if (loading) return <div className='flex items-center justify-center h-screen text-gray-400'>Loading rooms...</div>

    return (
        <div className='pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32 pb-20'>

            {/* Hotel Info */}
            {hotel && (
                <div className='mb-8'>
                    <button onClick={() => navigate(-1)} className='flex items-center gap-2 text-gray-500 text-sm mb-4 hover:text-gray-800'>
                        ← Back to Hotels
                    </button>
                    <h1 className='font-playfair text-4xl'>{hotel.name}</h1>
                    <div className='flex items-center gap-1 text-gray-500 mt-2'>
                        <img src={assets.locationIcon} alt="" className='h-4' />
                        <span>{hotel.address}</span>
                    </div>
                    <div className='flex items-center gap-2 mt-2'>
                        <StarDisplay value={avgRating} />
                        <span className='text-gray-600 font-medium'>{avgRating > 0 ? avgRating : 'No ratings yet'}</span>
                        {totalReviews > 0 && <span className='text-gray-400 text-sm'>({totalReviews} reviews)</span>}
                    </div>
                    <a
                        href={`https://wa.me/${hotel.contact}?text=Hi, I'm interested in a room at ${hotel.name}`}
                        target='_blank' rel='noreferrer'
                        className='mt-3 px-4 py-2 rounded text-white bg-green-500 hover:bg-green-600 transition-all text-sm inline-block'
                    >
                        Contact on WhatsApp
                    </a>
                    <div className='mt-6 max-w-2xl'>
                        <p className='text-sm text-gray-500 mb-2'>📍 Hotel Location</p>
                        {/* <HotelMap address={hotel.address} hotelName={hotel.name} /> */}
                        {/* <HotelMap address={hotel.address} hotelName={hotel.name} city={hotel.city} /> */}
                        <HotelMap lat={hotel.lat} lng={hotel.lng} hotelName={hotel.name} address={hotel.address} />
                    </div>
                </div>
            )}

            {/* Rooms */}
            <h2 className='text-xl font-medium text-gray-700 mb-6'>Available Rooms ({rooms.length})</h2>
            {rooms.length === 0 ? (
                <p className='text-gray-400'>No rooms available</p>
            ) : (
                <div className='flex flex-col gap-6'>
                    {rooms.map(room => (
                        <div key={room._id} className='flex flex-col md:flex-row items-start py-6 gap-6 border-b border-gray-200 last:border-0'>
                            <img
                                onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }}
                                src={room.images[0]} alt="room"
                                className='max-h-65 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer'
                            />
                            <div className='md:w-1/2 flex flex-col gap-2'>
                                <p className='text-gray-800 text-3xl font-playfair'>{room.roomType}</p>
                                <div className='flex flex-wrap items-center mt-3 mb-4 gap-4'>
                                    {room.amenities.map((item, index) => (
                                        <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100'>
                                            <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
                                            <p className='text-xs'>{item}</p>
                                        </div>
                                    ))}
                                </div>
                                <p className='text-xl font-medium'>{currency}{room.pricePerNight}/night</p>
                                <button
                                    onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }}
                                    className='mt-2 bg-primary text-white px-6 py-2.5 rounded-lg w-fit hover:bg-primary-dull transition-colors'
                                >
                                    Book Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Reviews Section */}
            <div className='mt-16 max-w-3xl'>
                <h2 className='text-2xl font-playfair text-gray-800 mb-6'>
                    Guest Reviews
                    {totalReviews > 0 && <span className='text-base font-normal text-gray-400 ml-2'>({totalReviews})</span>}
                </h2>

                {/* Review Form */}
                {user && canReview && (
                    <form onSubmit={submitReview} className='bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8'>
                        <p className='font-medium text-gray-700 mb-4'>Share your experience</p>
                        <div className='mb-4'>
                            <p className='text-sm text-gray-500 mb-2'>Rating</p>
                            <StarInput value={rating} onChange={setRating} />
                        </div>
                        <div className='mb-4'>
                            <p className='text-sm text-gray-500 mb-2'>Comment</p>
                            <textarea
                                value={comment}
                                onChange={e => setComment(e.target.value)}
                                rows={3}
                                placeholder='Tell us about your stay...'
                                className='w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary resize-none'
                                required
                            />
                        </div>
                        <button type='submit' disabled={submitting} className='bg-primary text-white px-6 py-2 rounded-lg text-sm hover:bg-primary-dull transition-colors disabled:opacity-50'>
                            {submitting ? 'Submitting...' : 'Submit Review'}
                        </button>
                    </form>
                )}

                {user && alreadyReviewed && (
                    <div className='bg-green-50 border border-green-200 rounded-lg px-4 py-3 mb-6 text-green-700 text-sm'>
                        ✓ You have already reviewed this hotel
                    </div>
                )}

                {user && !canReview && !alreadyReviewed && (
                    <div className='bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 mb-6 text-blue-600 text-sm'>
                        Only guests with completed bookings can leave a review
                    </div>
                )}

                {/* Reviews List */}
                {reviews.length === 0 ? (
                    <p className='text-gray-400 text-sm'>No reviews yet — be the first to review!</p>
                ) : (
                    <div className='flex flex-col gap-6'>
                        {reviews.map((review, i) => (
                            <div key={i} className='border-b border-gray-100 pb-6 last:border-0'>
                                <div className='flex items-center gap-3 mb-2'>
                                    <img src={review.user?.image || assets.avatar} alt="" className='w-9 h-9 rounded-full object-cover' />
                                    <div>
                                        <p className='font-medium text-gray-800 text-sm'>{review.user?.username || 'Guest'}</p>
                                        <p className='text-xs text-gray-400'>{new Date(review.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                                    </div>
                                </div>
                                <StarDisplay value={review.rating} />
                                <p className='text-gray-600 text-sm mt-2'>{review.comment}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default HotelRooms
