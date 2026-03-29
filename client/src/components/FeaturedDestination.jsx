// import React from 'react'
// import HotelCard from './HotelCard'
// import Title from './Title'
// import { useNavigate } from 'react-router-dom'
// import { useAppContext } from '../context/AppContext'

// const FeaturedDestination = () => {
//     const {rooms,navigate} = useAppContext()

//   return rooms.length > 0 && (
//     <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
//         <Title title='Featured Destination' subTitle='Discovered our handpicked selection of exceptional properties around the world , offering unparalled luxury and unforgettable experiences.'/>
//         <div className='flex flex-wrap items-center justify center gap-6 mt-20'>
//             {rooms.slice(0,4).map((room,index)=>(
//                 <HotelCard key={room._id} room={room} index={index}/>
//             ))}
//         </div>
//         <button onClick= {()=>{navigate('/rooms');scrollTo(0,0)}}className='my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer'>View all Destinations</button>
//     </div>
//   )
// }

// export default FeaturedDestination
import React from 'react'
import HotelCard from './HotelCard'
import Title from './Title'
import { useAppContext } from '../context/AppContext'

const FeaturedDestination = () => {
    const { hotels, rooms, navigate } = useAppContext()

    // attach first room image and min price to each hotel
    const hotelsWithData = hotels.map(hotel => {
        const hotelRooms = rooms.filter(r => r.hotel?._id === hotel._id)
        const minPrice = hotelRooms.length > 0 ? Math.min(...hotelRooms.map(r => r.pricePerNight)) : null
        const image = hotelRooms[0]?.images?.[0] || null
        return { ...hotel, minPrice, image }
    })

    return hotelsWithData.length > 0 && (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
            <Title title='Featured Destination' subTitle='Discovered our handpicked selection of exceptional properties around the world, offering unparalled luxury and unforgettable experiences.' />
            <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
                {hotelsWithData.slice(0, 4).map((hotel, index) => (
                    <HotelCard key={hotel._id} hotel={hotel} index={index} />
                ))}
            </div>
            <button onClick={() => { navigate('/rooms'); scrollTo(0, 0) }} className='my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer'>
                View all Destinations
            </button>
        </div>
    )
}

export default FeaturedDestination