// import React, { useEffect, useState } from 'react'
// import HotelCard from './HotelCard'
// import Title from './Title'
// import { useNavigate } from 'react-router-dom'
// import { useAppContext } from '../context/AppContext'

// const RecommendedHotels = () => {
//     const {rooms,searchedCities} = useAppContext()
//     const [recommended,setRecommended] = useState([])

//     const filterHotels = ()=>{
//         const filteredHotels = rooms.slice().filter(room=>searchedCities.includes(room.hotel.city))
//         setRecommended(filteredHotels)
//     }

//     useEffect(()=>{
//         filterHotels()
//     },[rooms,searchedCities])

//   return recommended.length > 0 && (
//     <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
//         <Title title='Recommended Hotels' subTitle='Discovered our handpicked selection of exceptional properties around the world , offering unparalled luxury and unforgettable experiences.'/>
//         <div className='flex flex-wrap items-center justify center gap-6 mt-20'>
//             {recommended.slice(0,4).map((room,index)=>(
//                 <HotelCard key={room._id} room={room} index={index}/>
//             ))}
//         </div>
//     </div>
//   )
// }

// export default RecommendedHotels

import React, { useEffect, useState } from 'react'
import HotelCard from './HotelCard'
import Title from './Title'
import { useAppContext } from '../context/AppContext'

const RecommendedHotels = () => {
    const { rooms, hotels, searchedCities } = useAppContext()
    const [recommended, setRecommended] = useState([])

    const filterHotels = () => {
        // Get hotels in searched cities
        const filtered = hotels.filter(hotel => searchedCities.includes(hotel.city))
        
        // Attach first room image and min price to each hotel
        const hotelsWithData = filtered.map(hotel => {
            const hotelRooms = rooms.filter(r => r.hotel?._id === hotel._id)
            const minPrice = hotelRooms.length > 0 ? Math.min(...hotelRooms.map(r => r.pricePerNight)) : null
            const image = hotelRooms[0]?.images?.[0] || null
            return { ...hotel, minPrice, image }
        })

        setRecommended(hotelsWithData)
    }

    useEffect(() => { filterHotels() }, [rooms, hotels, searchedCities])

    return recommended.length > 0 && (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
            <Title title='Recommended Hotels' subTitle='Discover our handpicked selection of exceptional properties, offering unparalleled luxury and unforgettable experiences.' />
            <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
                {recommended.slice(0, 4).map((hotel, index) => (
                    <HotelCard key={hotel._id} hotel={hotel} index={index} />
                ))}
            </div>
        </div>
    )
}

export default RecommendedHotels
