import React, { useEffect, useState } from 'react'
import Title from './components/Title'
// import { userBookingsDummyData } from './assets/assets'
import { assets } from './assets/assets'
import { useAppContext } from './context/AppContext'
import toast from 'react-hot-toast'

const MyBookings = () => {
    const { axios, getToken, user } = useAppContext()
    const [bookings, setBookings] = useState([])
    const [cancelModal, setCancelModal] = useState(null)   // holds { booking, preview }
    const [cancelling, setCancelling] = useState(false)
    const [cancelReceipt, setCancelReceipt] = useState(null)


    const fetchUserBookings = async () => {
        try {
            const { data } = await axios.get('/api/bookings/user', { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                setBookings(data.bookings)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const handlePayment = async (bookingId) => {
        try {
            const { data } = await axios.post('/api/bookings/stripe-payment', { bookingId }, { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                window.location.href = data.url
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    // const handleCancelClick = async (booking) => {
    //     try {
    //         const { data } = await axios.get(`/api/refunds/preview/${booking._id}`, {
    //             headers: { Authorization: `Bearer ${await getToken()}` }
    //         })
    //         if (data.success) setCancelModal({ booking, preview: data })
    //         else toast.error(data.message)
    //     } catch (error) {
    //         toast.error(error.message)
    //     }
    // }

    const handleCancelClick = async (booking) => {
        if (!booking.isPaid) {
            if (!window.confirm('Cancel this booking?')) return
            try {
                const { data } = await axios.post('/api/refunds/request', {
                    bookingId: booking._id
                }, { headers: { Authorization: `Bearer ${await getToken()}` } })
                if (data.success) {
                    toast.success('Booking cancelled')
                    fetchUserBookings()
                } else toast.error(data.message)
            } catch (error) {
                toast.error(error.message)
            }
            return
        }
        // Paid booking — show refund preview modal
        try {
            const { data } = await axios.get(`/api/refunds/preview/${booking._id}`, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setCancelModal({ booking, preview: data })
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }
    const handleConfirmCancel = async () => {
        setCancelling(true)
        try {
            const { data } = await axios.post('/api/refunds/request', {
                bookingId: cancelModal.booking._id
            }, { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                toast.success(data.message)
                setCancelModal(null)
                setCancelReceipt(data)
                fetchUserBookings()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setCancelling(false)
        }
    }


    useEffect(() => {
        if (user) {
            fetchUserBookings()
        }
    }, [user])
    return (
        <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>
            <Title title='My Bookings' subTitle='Easily manage your past,cuurent and upcoming hotel reservations in one place . Plan your trips seamlessly with just a few clicks' align='left' />
            <div className='max-w-6xl mt-8 w-full text-gray-800'>

                {/* <div className='hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3'>
                    <div className='w-1/3'>Hotels</div>
                    <div className='w-1/3'>Date & Timings</div>
                    <div className='w-1/3'>Payments</div>
                </div> */}
                <div className='hidden md:grid md:grid-cols-[3fr_3fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3'>
                    <div>Hotels</div>
                    <div>Date & Timings</div>
                    <div>Payments</div>
                </div>
                {bookings.map((booking) => (

                    // <div key={booking._id} className='grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6 first:border-t'>
                    <div key={booking._id} className='grid grid-cols-1 md:grid-cols-[3fr_3fr_1fr] w-full border-b border-gray-300 py-6 first:border-t'>

                        {/* hotel details */}
                        <div className='flex flex-col md:flex-row'>

                            <img src={booking.room?.images?.[0] || '/placeholder.jpg'} alt="hotel-img" className='min-md:w-44 rounded shadow object-cover' />
                            {/* <div className='flex flex-col gap-1.5 max-md:mt-3 min-md:ml-4'>

                                <p className='font-playfair text-2xl'>
                                    {booking.hotel.name}
                                    <span className='font-inter text-sm'> ({booking.room?.roomType})</span>
                                </p>

                                <div className='flex items-center gap-1 text-sm text-gray-500'>
                                    <img src={assets.locationIcon} alt="location-icon" />
                                    <span>{booking.hotel.address}</span>
                                </div>

                                <div className='flex items-center gap-1 text-sm text-gray-500'>
                                    <img src={assets.locationIcon} alt="location-icon" />
                                    <span>Guests: {booking.guests}</span>
                                </div>
                                <p className='text-base'>Total: ${booking.totalPrice}</p>

                            </div> */}
                            <div className='flex flex-col gap-1.5 max-md:mt-3 min-md:ml-4'>
                                <p className='font-playfair text-2xl'>
                                    {booking.hotel?.name}
                                    <span className='font-inter text-sm'> ({booking.room?.roomType})</span>
                                </p>
                                <div className='flex items-center gap-1 text-sm text-gray-500'>
                                    <img src={assets.locationIcon} alt="location-icon" />
                                    <span>{booking.hotel?.address}</span>
                                </div>
                                <div className='flex items-center gap-1 text-sm text-gray-500'>
                                    <img src={assets.locationIcon} alt="location-icon" />
                                    <span>Guests: {booking.guests}</span>
                                </div>
                                <p className='text-base'>Total: ₹{booking.totalPrice}</p>
                            </div>
                        </div>

                        {/* date & timing */}
                        {/* <div className='flex flex-row md:items-center md:gap-12 mt-3 gap-8'>
                            <div>
                                <p>Check-In:</p>
                                <p className='text-gray-500 text-sm'>{new Date(booking.checkInDate).toDateString()}</p>
                            </div>
                            <div>
                                <p>Check-Out:</p>
                                <p className='text-gray-500 text-sm'>{new Date(booking.checkOutDate).toDateString()}</p>
                            </div>
                        </div> */}
                        {/* <div className='flex flex-col gap-2 mt-3'> */}
                        <div className='flex flex-row gap-6 mt-3 md:mt-0 flex-wrap'>
                            <div>
                                <p className='text-sm font-medium'>Check-In:</p>
                                <p className='text-gray-500 text-sm'>{new Date(booking.checkInDate).toDateString()}</p>
                            </div>
                            <div>
                                <p className='text-sm font-medium'>Check-Out:</p>
                                <p className='text-gray-500 text-sm'>{new Date(booking.checkOutDate).toDateString()}</p>
                            </div>
                            <div>
                                <p className='text-sm font-medium'>Duration:</p>
                                <span className='text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium'>
                                    {Math.round((new Date(booking.checkOutDate) - new Date(booking.checkInDate)) / (1000 * 60 * 60 * 24))} days
                                </span>
                            </div>
                        </div>

                        {/* payment */}
                        <div className='flex flex-col items-start justify-center pt-3'>
                            {/* {booking.status === 'cancelled' ? (
                                <span className='mt-2 text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full'>Cancelled</span>
                            ) : ( */}
                            {/* {booking.status === 'cancelled' ? (
                                booking.isPaid ? (
                                    <span className='mt-2 text-xs text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full'>⏳ Refund Pending</span>
                                ) : (
                                    <span className='mt-2 text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full'>Cancelled</span>
                                )
                            ) : ( */}
                            {booking.status === 'cancelled' ? (
                                <span className='mt-2 text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full'>Cancelled</span>
                            ) : booking.status === 'cancel_requested' ? (
                                <span className='mt-2 text-xs text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full'>⏳ Refund Pending</span>
                            ) : (
                                <>
                                    <div className='flex items-center gap-2'>
                                        <div className={`h-3 w-3 rounded-full ${booking.isPaid ? "bg-green-500" : "bg-red-500"}`}></div>
                                        <p className={`text-sm ${booking.isPaid ? "text-green-500" : "text-red-500"}`}>
                                            {booking.isPaid ? "Paid" : "Unpaid"}
                                        </p>
                                    </div>
                                    {!booking.isPaid && (
                                        <button onClick={() => handlePayment(booking._id)} className='px-4 py-1.5 mt-4 text-xs border border-gray-400 rounded-full hover:bg-gray-500 transition-all cursor-pointer'>
                                            Pay Now
                                        </button>
                                    )}
                                    {new Date(booking.checkOutDate) > new Date() && (
                                        <button onClick={() => handleCancelClick(booking)} className='px-4 py-1.5 mt-2 text-xs border border-red-300 text-red-500 rounded-full hover:bg-red-50 transition-all cursor-pointer'>
                                            Cancel Booking
                                        </button>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {cancelModal && (
                <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4'>
                    <div className='bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl'>
                        <h2 className='text-lg font-bold text-gray-800 mb-1'>Cancel Booking</h2>
                        <p className='text-sm text-gray-500 mb-5'>Are you sure you want to cancel this booking?</p>
                        <div className='bg-gray-50 rounded-xl p-4 space-y-3 mb-5 text-sm'>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Hotel</span>
                                <span className='font-medium'>{cancelModal.booking.hotel?.name}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Amount Paid</span>
                                <span className='font-medium'>₹{cancelModal.booking.totalPrice}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Refund Policy</span>
                                <span className={`font-medium ${cancelModal.preview.percent === 100 ? 'text-green-600' : cancelModal.preview.percent === 50 ? 'text-amber-600' : 'text-red-500'}`}>
                                    {cancelModal.preview.percent}% refund
                                </span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Refund Amount</span>
                                <span className='text-lg font-bold text-indigo-600'>₹{cancelModal.preview.amount}</span>
                            </div>
                            <p className='text-xs text-gray-400 pt-1'>{cancelModal.preview.reason}</p>
                        </div>
                        <div className='flex gap-3'>
                            <button onClick={() => setCancelModal(null)}
                                className='flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-lg text-sm hover:bg-gray-50'>
                                Go Back
                            </button>
                            <button onClick={handleConfirmCancel} disabled={cancelling}
                                className='flex-1 bg-red-500 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-red-600 disabled:opacity-50'>
                                {cancelling ? 'Cancelling...' : 'Confirm Cancel'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Cancellation Receipt Modal */}
            {cancelReceipt && (
                <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4'>
                    <div className='bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl'>
                        <div className='text-center mb-6'>
                            <div className='w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                                <svg className='w-8 h-8 text-blue-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                                </svg>
                            </div>
                            <h2 className='text-xl font-bold text-gray-800'>Booking Cancelled</h2>
                            <p className='text-sm text-gray-500 mt-1'>{cancelReceipt.message}</p>
                        </div>
                        {cancelReceipt.refundAmount > 0 && (
                            <div className='bg-blue-50 border border-blue-100 rounded-xl p-4 space-y-2 mb-5 text-sm'>
                                <div className='flex justify-between'>
                                    <span className='text-gray-500'>Refund Amount</span>
                                    <span className='text-xl font-bold text-green-600'>₹{cancelReceipt.refundAmount}</span>
                                </div>
                                <div className='flex justify-between'>
                                    <span className='text-gray-500'>Refund %</span>
                                    <span className='font-medium'>{cancelReceipt.refundPercent}%</span>
                                </div>
                                <p className='text-xs text-gray-400'>Refund will be processed after admin approval</p>
                            </div>
                        )}
                        <button onClick={() => setCancelReceipt(null)}
                            className='w-full bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700'>
                            Done
                        </button>
                    </div>
                </div>
            )}

        </div>
    )
}

export default MyBookings