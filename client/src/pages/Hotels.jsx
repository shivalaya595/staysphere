import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAppContext } from "../context/AppContext";
import { assets, facilityIcons } from "../assets/assets";
import StarRating from "../components/StarRating";

const Hotels = () => {
    const { hotels, navigate, rooms } = useAppContext()
    const [searchParams] = useSearchParams()
    const destination = searchParams.get('destination') || ''
    const hotelParam = searchParams.get('hotel') || ''

    const filteredHotels = useMemo(() => {
        return hotels.filter(h => {
            const matchCity = destination ? h.city?.toLowerCase().includes(destination.toLowerCase()) : true
            const matchName = hotelParam ? h.name?.toLowerCase().includes(hotelParam.toLowerCase()) : true
            return matchCity && matchName
        })
    }, [hotels, destination, hotelParam])

    return (
        <div className='pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32 pb-20'>
            <div className='mb-8'>
                <h1 className='font-playfair text-4xl md:text-[40px]'>
                    {destination ? `Hotels in ${destination}` : hotelParam ? `Results for "${hotelParam}"` : 'All Hotels'}
                </h1>
                <p className='text-gray-500 mt-2'>{filteredHotels.length} hotel{filteredHotels.length !== 1 ? 's' : ''} found</p>
            </div>

            {filteredHotels.length === 0 ? (
                <div className='flex flex-col items-center justify-center py-20 text-gray-400'>
                    <p className='text-xl'>No hotels found</p>
                    <p className='text-sm mt-2'>Try a different destination</p>
                </div>
            ) : (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                    {filteredHotels.map(hotel => (
                        <div
                            key={hotel._id}
                            onClick={() => { navigate(`/hotels/${hotel._id}`); scrollTo(0, 0) }}
                            className='bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300'
                        >
                            {/* Hotel image — use first room image or placeholder */}
                            <div className='h-48 bg-gray-100 flex items-center justify-center overflow-hidden'>
                                {/* <img
                                    src={hotel.image || assets.regImage}
                                    alt={hotel.name}
                                    className='w-full h-full object-cover'
                                    onError={e => e.target.src = assets.regImage}
                                /> */}
                                <img
                                    src={rooms.find(r => r.hotel?._id === hotel._id)?.images?.[0] || assets.regImage}
                                    alt={hotel.name}
                                    className='w-full h-full object-cover'
                                    onError={e => e.target.src = assets.regImage}
                                />
                            </div>
                            <div className='p-4'>
                                <h2 className='font-playfair text-xl text-gray-800'>{hotel.name}</h2>
                                <div className='flex items-center gap-1 text-gray-500 text-sm mt-1'>
                                    <img src={assets.locationIcon} alt="" className='h-3.5' />
                                    <span>{hotel.city}</span>
                                </div>
                                {/* <div className='flex items-center mt-2'>
                                    <StarRating />
                                    <p className='ml-2 text-xs text-gray-400'>200+ reviews</p>
                                </div> */}
                                <div className='flex items-center mt-2'>
                                    <StarRating rating={hotel.avgRating || 0} />
                                    <p className='ml-2 text-xs text-gray-400'>
                                        {hotel.totalReviews > 0 ? `${hotel.totalReviews} review${hotel.totalReviews !== 1 ? 's' : ''}` : 'No reviews yet'}
                                    </p>
                                </div>
                                <p className='text-sm text-gray-500 mt-1'>
                                    {hotel.roomCount > 0 ? `${hotel.roomCount} room${hotel.roomCount > 1 ? 's' : ''} available` : 'No rooms yet'}
                                </p>
                                <button className='mt-3 w-full bg-primary text-white py-2 rounded-lg text-sm hover:bg-primary-dull transition-colors'>
                                    View Rooms
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Hotels
