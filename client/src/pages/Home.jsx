// import React from 'react'
// import Hero from '../components/Hero'
// import FeaturedDestination from '../components/FeaturedDestination'
// import ExclusiveOffers from '../components/ExclusiveOffers'
// import Testimonial from '../components/Testimonial'
// import NewsLetter from '../components/NewsLetter'
// import RecommendedHotels from '../components/RecommendedHotels'
// import { Navigate, useNavigate } from 'react-router-dom'

// const Home = () => {
//   const navigate=useNavigate()
//   return (
//     <>
//       <Hero/>
//       <RecommendedHotels/>
//       <FeaturedDestination/>
//       {/* <ExclusiveOffers/> */}
//       {/* <Testimonial/> */}
//       {/* <NewsLetter/> */}
//       <button onClick={() => navigate('/admin-login')} 
//         className='fixed bottom-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-xs z-50'>
//         Admin Login
//       </button>
//     </>
//   )
// }

// export default Home

import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import ExclusiveOffers from '../components/ExclusiveOffers'
import Testimonial from '../components/Testimonial'
import NewsLetter from '../components/NewsLetter'
import RecommendedHotels from '../components/RecommendedHotels'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const Home = () => {
  const navigate = useNavigate()
  const { isAdmin } = useAppContext()

  return (
    <>
      <Hero/>
      <RecommendedHotels/>
      <FeaturedDestination/>
      {isAdmin && (
        <button onClick={() => navigate('/admin-login')} 
          className='fixed bottom-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-xs z-50'>
          Admin Login
        </button>
      )}
    </>
  )
}

export default Home