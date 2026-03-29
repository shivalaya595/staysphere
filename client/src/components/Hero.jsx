// import React, { useState } from 'react'
// import { assets, cities } from '../assets/assets'
// import { useAppContext } from '../context/AppContext'

// const Hero = () => {
//     const { navigate, getToken, axios, setSearchedCities } = useAppContext()
//     const [destination, setDestination] = useState('') 

//     const onSearch = async (e)=>{
//         e.preventDefault()
//         navigate(`/rooms?destination=${destination}`)

//         // call api to save recent serach cities 
//         await axios.post('/api/user/store-recent-search',{recentSearchedCity:destination},{headers: {Authorization: `Bearer ${await getToken()}`}});

//         // add destinationto searchedCities max 3 recent searched cities 
//         setSearchedCities((prevSearchedCities)=>{
//             const updatedSearchedCities = [...prevSearchedCities,destination];
//             if(updatedSearchedCities.length>3){
//                 updatedSearchedCities.shift();
//             }
//             return updatedSearchedCities;
//         })

//     }
//     return (
//         // <div className='flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover bg-cnter h-screen'>
//         <div className='flex flex-col items-center justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover bg-center h-screen text-center'>
//             <p className='bg-[#49B9FF]/50 px-3.5 py-1 rounded-full mt-20'>The Ultimate Hotel Experience</p>
//             <h1 className='font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-[56px] font-bold md:font-extrabold max-w-xl mt-4'>Discover Your Perfect Gateway Destination</h1>
//             <p className='max-w-130 mt-2 text-sm md:text-base'>Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey today</p>

//             <form onSubmit={onSearch} className='bg-white text-gray-500 rounded-lg px-6 py-4 mt-8 flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto'>

//                 <div>
//                     <div className='flex items-center gap-2'>
//                         <img src={assets.calenderIcon} alt="" className='h-4' />
//                         <label htmlFor="destinationInput">Destination</label>
//                     </div>
//                     <input onChange={e=>setDestination(e.target.value)} value={destination} list='destinations' id="destinationInput" type="text" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" placeholder="Type here" required />
//                     <datalist id='destinations'>
//                         {cities.map((city, index) => (
//                             <option value={city} key={index} />
//                         ))}
//                     </datalist>
//                 </div>

//                 <div>
//                     <div className='flex items-center gap-2'>
//                         <img src={assets.calenderIcon} alt="" className='h-4' />
//                         <label htmlFor="checkIn">Check in</label>
//                     </div>
//                     <input id="checkIn" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
//                 </div>

//                 <div>
//                     <div className='flex items-center gap-2'>
//                         <img src={assets.calenderIcon} alt="" className='h-4' />
//                         <label htmlFor="checkOut">Check out</label>
//                     </div>
//                     <input id="checkOut" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
//                 </div>

//                 <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
//                     <label htmlFor="guests">Guests</label>
//                     <input min={1} max={4} id="guests" type="number" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16" placeholder="0" />
//                 </div>

//                 <button className='flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1' >
//                     <img src={assets.searchIcon} alt="searchIcon" className='h-7' />

//                     <span>Search</span>
//                 </button>
//             </form>

//         </div>
//     )
// }

// export default Hero

import React, { useState, useMemo } from 'react'
import { assets } from '../assets/assets'
import { toast } from 'react-hot-toast'  // ← add this
import { useAppContext } from '../context/AppContext'

const INDIA_DATA = {
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Tirupati", "Rajahmundry", "Kakinada", "Kadapa", "Anantapur"],
    "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat", "Tawang", "Ziro"],
    "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur"],
    "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Bihar Sharif", "Arrah", "Begusarai"],
    "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Rajnandgaon", "Jagdalpur"],
    "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda", "Calangute"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar", "Anand"],
    "Haryana": ["Faridabad", "Gurgaon", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar", "Karnal", "Sonipat"],
    "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala", "Solan", "Mandi", "Kullu", "Kangra", "Kasauli"],
    "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi", "Kalaburagi", "Tumakuru", "Udupi"],
    "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Palakkad", "Alappuzha", "Kannur"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Dewas", "Satna", "Ratlam"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Solapur", "Amravati", "Thane", "Kolhapur"],
    "Manipur": ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"],
    "Meghalaya": ["Shillong", "Tura", "Jowai", "Nongstoin"],
    "Mizoram": ["Aizawl", "Lunglei", "Champhai"],
    "Nagaland": ["Kohima", "Dimapur", "Mokokchung"],
    "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore"],
    "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Pathankot"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer", "Bhilwara", "Alwar", "Pushkar"],
    "Sikkim": ["Gangtok", "Namchi", "Gyalshing", "Mangan"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Vellore", "Erode", "Ooty"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam"],
    "Tripura": ["Agartala", "Udaipur", "Dharmanagar"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Meerut", "Allahabad", "Ghaziabad", "Noida", "Bareilly", "Aligarh", "Moradabad", "Gorakhpur", "Mathura", "Ayodhya"],
    "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rishikesh", "Nainital", "Mussoorie"],
    "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Malda", "Darjeeling"],
    "Delhi": ["New Delhi", "Dwarka", "Rohini", "Janakpuri", "Laxmi Nagar", "Saket", "Pitampura", "Karol Bagh"],
    "Jammu & Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Sopore", "Kathua"],
    "Ladakh": ["Leh", "Kargil"],
    "Chandigarh": ["Chandigarh"],
    "Puducherry": ["Puducherry", "Karaikal", "Mahe"],
    "Andaman & Nicobar": ["Port Blair", "Diglipur", "Rangat"],
    "Lakshadweep": ["Kavaratti", "Agatti"],
    "Dadra & Nagar Haveli": ["Silvassa", "Amli"],
    "Daman & Diu": ["Daman", "Diu"],
}

const Hero = () => {
    const { navigate, getToken, axios, setSearchedCities, rooms } = useAppContext()
    const [selectedState, setSelectedState] = useState('')
    const [selectedCity, setSelectedCity] = useState('')
    const [hotelSearch, setHotelSearch] = useState('')


    // Only show states that have hotel listings
    const availableStates = useMemo(() => {
        const citiesWithHotels = new Set(rooms.map(r => r.hotel?.city))
        return Object.keys(INDIA_DATA).filter(state =>
            INDIA_DATA[state].some(city => citiesWithHotels.has(city))
        ).sort()
    }, [rooms])

    // Only show cities in selected state that have hotel listings
    const availableCities = useMemo(() => {
        if (!selectedState) return []
        const citiesWithHotels = new Set(rooms.map(r => r.hotel?.city))
        return (INDIA_DATA[selectedState] || []).filter(city => citiesWithHotels.has(city))
    }, [selectedState, rooms])

    const handleStateChange = (e) => {
        setSelectedState(e.target.value)
        setSelectedCity('')
    }

    // const onSearch = async (e) => {
    //     e.preventDefault()
    //     if (hotelSearch) {
    //         navigate(`/rooms?hotel=${hotelSearch}`)
    //         return
    //     }
    //     if (!selectedCity) return
    //     navigate(`/rooms?destination=${selectedCity}`)

    //     e.preventDefault()
    //     if (!selectedCity) return
    //     navigate(`/rooms?destination=${selectedCity}`)

    //     try {
    //         await axios.post('/api/user/store-recent-search',
    //             { recentSearchedCity: selectedCity },
    //             { headers: { Authorization: `Bearer ${await getToken()}` } }
    //         )
    //         setSearchedCities(prev => {
    //             const updated = [...prev, selectedCity]
    //             if (updated.length > 3) updated.shift()
    //             return updated
    //         })
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }
    const onSearch = async (e) => {
        e.preventDefault()

        // if hotel name is given, skip state/city requirement
        if (hotelSearch.trim()) {
            navigate(`/rooms?hotel=${hotelSearch}`)
            return
        }

        // otherwise city is required
        if (!selectedCity) {
            toast.error('Please select a city')
            return
        }

        navigate(`/rooms?destination=${selectedCity}`)
        try {
            await axios.post('/api/user/store-recent-search',
                { recentSearchedCity: selectedCity },
                { headers: { Authorization: `Bearer ${await getToken()}` } }
            )
            setSearchedCities(prev => {
                const updated = [...prev, selectedCity]
                if (updated.length > 3) updated.shift()
                return updated
            })
        } catch (error) {
            console.log(error)
        }
    }


    return (
        <div className='flex flex-col items-center justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover bg-center h-screen text-center'>
            <p className='bg-[#49B9FF]/50 px-3.5 py-1 rounded-full mt-20'>The Ultimate Hotel Experience</p>
            <h1 className='font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-[56px] font-bold md:font-extrabold max-w-xl mt-4'>Discover Your Perfect Gateway Destination</h1>
            <p className='max-w-130 mt-2 text-sm md:text-base'>Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey today</p>

            <form onSubmit={onSearch} className='bg-white text-gray-500 rounded-lg px-6 py-4 mt-8 flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto'>
                {/* Hotel Name Search */}
                <div>
                    <div className='flex items-center gap-2'>
                        <img src={assets.searchIcon} alt="" className='h-4' />
                        <label htmlFor="hotelName">Hotel Name</label>
                    </div>
                    <input
                        id="hotelName"
                        type="text"
                        value={hotelSearch}
                        onChange={e => setHotelSearch(e.target.value)}
                        list='hotelSuggestions'
                        className='rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none w-full'
                        placeholder="Search hotel..."
                    />
                    <datalist id='hotelSuggestions'>
                        {rooms
                            .filter(r => r.hotel?.name.toLowerCase().includes(hotelSearch.toLowerCase()))
                            .map((r, i) => (
                                <option key={i} value={r.hotel?.name} />
                            ))
                        }
                    </datalist>
                </div>
                {/* State Dropdown */}
                <div>
                    <div className='flex items-center gap-2'>
                        <img src={assets.calenderIcon} alt="" className='h-4' />
                        <label htmlFor="stateInput">State</label>
                    </div>
                    <select
                        id="stateInput"
                        value={selectedState}
                        onChange={handleStateChange}
                        className='rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none w-full'
                        required={!hotelSearch}
                    >
                        <option value="">Select State</option>
                        {availableStates.map((state, i) => (
                            <option key={i} value={state}>{state}</option>
                        ))}
                    </select>
                </div>

                {/* City Dropdown */}
                <div>
                    <div className='flex items-center gap-2'>
                        <img src={assets.calenderIcon} alt="" className='h-4' />
                        <label htmlFor="cityInput">City</label>
                    </div>
                    <select
                        id="cityInput"
                        value={selectedCity}
                        onChange={e => setSelectedCity(e.target.value)}
                        className='rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none w-full'
                        required={!hotelSearch}
                        disabled={!selectedState && !hotelSearch}
                    >
                        <option value="">{selectedState ? 'Select City' : 'Select State First'}</option>
                        {availableCities.map((city, i) => (
                            <option key={i} value={city}>{city}</option>
                        ))}
                    </select>
                </div>

                {/* Check In */}
                <div>
                    <div className='flex items-center gap-2'>
                        <img src={assets.calenderIcon} alt="" className='h-4' />
                        <label htmlFor="checkIn">Check in</label>
                    </div>
                    <input id="checkIn" type="date" className='rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none' />
                </div>

                {/* Check Out */}
                <div>
                    <div className='flex items-center gap-2'>
                        <img src={assets.calenderIcon} alt="" className='h-4' />
                        <label htmlFor="checkOut">Check out</label>
                    </div>
                    <input id="checkOut" type="date" className='rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none' />
                </div>

                {/* Guests */}
                <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
                    <label htmlFor="guests">Guests</label>
                    <input min={1} max={4} id="guests" type="number" className='rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none max-w-16' placeholder="0" />
                </div>

                <button className='flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1'>
                    <img src={assets.searchIcon} alt="searchIcon" className='h-7' />
                    <span>Search</span>
                </button>
            </form>
        </div>
    )
}

export default Hero
