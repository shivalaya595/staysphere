// import React, { useState } from 'react'
// import { assets, cities } from '../assets/assets'
// import { useAppContext } from '../context/AppContext'
// import { toast } from 'react-hot-toast'

// const HotelReg = () => {

//     const {setShowHotelReg,axios,getToken,setIsOwner} =useAppContext()
//     const [name,setName] =useState("")
//     const [address,setAddress] =useState("")
//     const [contact,setContact] =useState("")
//     const [city,setCity] =useState("")

//     const onSubmitHandler = async(event)=>{
//         try {
//             event.preventDefault()
//             const {data} = await axios.post('/api/hotels/',{name,contact,address,city},{headers:{Authorization:`Bearer ${await getToken()}`}})
//             if(data.success){
//                 toast.success(data.message)
//                 setIsOwner(true)
//                 setShowHotelReg(false)
//             }else{
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//   return (
//     <div onClick={()=> setShowHotelReg(false)} className='fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center justify-center bg-black/70'>
//         <form onSubmit={onSubmitHandler} onClick={(e)=> e.stopPropagation()} className='flex bg-white rounded-xl max-w-4xl max-md:mx-2'>
//             <img src={assets.regImage} alt="reg-image" className='w-1/2 rounded-xl hidden md:block'/>
//             <div className='relative flex flex-col items-center md:w-1/2 p-8 md:p-10'>
//                 <img src={assets.closeIcon} alt="close-icon" className='absolute top-4 right-4 h-4 w-4 cursor-pointer' onClick={()=>setShowHotelReg(false)}/>
//                 <p className='text-2xl font-semibold mt-6'>Register Your Hotel</p>
//                 {/* hotel name */}
//                 <div className='w-full mt-4'>
//                     <label htmlFor='name' className='font-medium text-gray-500'>
//                         Hotel Name
//                     </label>
//                     <input id='name' onChange={(e)=> setName(e.target.value)} value={name} type="text" placeholder='Type Here' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 fdont-light' required/>
//                 </div>
//                 {/* phone */}
//                 <div className='w-full mt-4'>
//                     <label htmlFor='contact' className='font-medium text-gray-500'>
//                         Phone
//                     </label>
//                     <input onChange={(e)=> setContact(e.target.value)} value={contact} id='contact' type="text" placeholder='Type Here' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 fdont-light' required/>
//                 </div>
//                 {/* address */}
//                 <div className='w-full mt-4'>
//                     <label htmlFor='address' className='font-medium text-gray-500'>
//                         Address
//                     </label>
//                     <input id='address' onChange={(e)=> setAddress(e.target.value)} value={address} type="text" placeholder='Type Here' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 fdont-light' required/>
//                 </div>
//                 {/* select city drop down */}
//                 <div className='w-full mt-4 max-w-60 mr-auto'>
//                     <label htmlFor='city' className='font-medium text-gray-500'>City</label>
//                     <select id='city' onChange={(e)=> setCity(e.target.value)} value={city} className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required >
//                         <option value="">Select City</option>
//                         {cities.map((city)=>(
//                             <option key={city} value={city}>{city}</option>
//                         ))}
//                     </select>
//                 </div>
//                 <button className='bg-indigo-500 hover:bg-indigo-600 transition-all text-white mr-auto px-6 py-2 rounded cursor-pointer mt-6'>
//                     Register
//                 </button>
//             </div>
//         </form>
//     </div>
//   )
// }

// export default HotelReg

import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import { toast } from 'react-hot-toast'
import PinDropMap from '../components/PinDropMap'
import LocationPicker from '../components/LocationPicker'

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

const HotelReg = () => {
    const { setShowHotelReg, axios, getToken, setIsOwner } = useAppContext()
    const [name, setName] = useState("")
    const [contact, setContact] = useState("")
    const [state, setState] = useState("")
    const [city, setCity] = useState("")
    const [postalCode, setPostalCode] = useState("")
    const [address, setAddress] = useState("")
    const [loading, setLoading] = useState(false)
    const [lat, setLat] = useState(null)
    const [lng, setLng] = useState(null)

    const states = Object.keys(INDIA_DATA).sort()
    const cities = state ? INDIA_DATA[state] : []

    const handleStateChange = (e) => {
        setState(e.target.value)
        setCity("")
    }

    // const getCoordinates = async (fullAddress) => {
    //     try {
    //         const encoded = encodeURIComponent(fullAddress)
    //         const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&limit=1`)
    //         const data = await res.json()
    //         if (data.length > 0) return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }
    //     } catch (err) { }
    //     return { lat: null, lng: null }
    // }
    const getCoordinates = async (streetAddress, city, state, postalCode) => {
        const queries = [
            `${streetAddress}, ${city}, ${state}, ${postalCode}, India`,  // full address
            `${city}, ${postalCode}, India`,                               // city + postal
            `${city}, ${state}, India`,                                    // city + state
            `${state}, India`                                              // state only
        ]
        try {
            for (const query of queries) {
                const encoded = encodeURIComponent(query)
                const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&limit=1`)
                const data = await res.json()
                if (data.length > 0) return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }
            }
        } catch (err) { }
        return { lat: null, lng: null }
    }
    // const onSubmitHandler = async (event) => {
    //     try {
    //         event.preventDefault()
    //         const fullAddress = `${address}, ${city}, ${state} - ${postalCode}`
    //         const { data } = await axios.post('/api/hotels/', {
    //             name,
    //             contact,
    //             address: fullAddress,
    //             city
    //         }, { headers: { Authorization: `Bearer ${await getToken()}` } })
    //         if (data.success) {
    //             toast.success(data.message)
    //             setIsOwner(true)
    //             setShowHotelReg(false)
    //         } else {
    //             toast.error(data.message)
    //         }
    //     } catch (error) {
    //         toast.error(error.message)
    //     }
    // }
    // const onSubmitHandler = async (event) => {
    //     try {
    //         event.preventDefault()
    //         setLoading(true)                                          // NEW
    //         const fullAddress = `${address}, ${city}, ${state} - ${postalCode}`
    //         // const { lat, lng } = await getCoordinates(fullAddress)  // NEW
    //         // const { lat, lng } = await getCoordinates(address, city, state, postalCode)
    //         const { lat, lng } = await getCoordinates(address, city, state, postalCode)
    //         console.log('Coordinates:', lat, lng, 'for:', address, city, state, postalCode)
    //         const { data } = await axios.post('/api/hotels/', {
    //             name,
    //             contact,
    //             address: fullAddress,
    //             city,
    //             lat,                                                 // NEW
    //             lng                                                  // NEW
    //         }, { headers: { Authorization: `Bearer ${await getToken()}` } })
    //         if (data.success) {
    //             toast.success(data.message)
    //             setIsOwner(true)
    //             setShowHotelReg(false)
    //         } else {
    //             toast.error(data.message)
    //         }
    //     } catch (error) {
    //         toast.error(error.message)
    //     } finally {
    //         setLoading(false)                                        // NEW
    //     }
    // }

    const onSubmitHandler = async (event) => {
        try {
            event.preventDefault()
            setLoading(true)
            const fullAddress = `${address}, ${city}, ${state} - ${postalCode}`
            const { data } = await axios.post('/api/hotels/', {
                name, contact, address: fullAddress, city, lat, lng
            }, { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                toast.success(data.message)
                setIsOwner(true)
                setShowHotelReg(false)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div onClick={() => setShowHotelReg(false)} className='fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center justify-center bg-black/70'>
            <form onSubmit={onSubmitHandler} onClick={(e) => e.stopPropagation()} className='flex bg-white rounded-xl max-w-4xl max-md:mx-2 max-h-screen overflow-y-auto'>
                <img src={assets.regImage} alt="reg-image" className='w-1/2 rounded-xl hidden md:block object-cover' />
                <div className='relative flex flex-col items-center md:w-1/2 p-8 md:p-10'>
                    <img src={assets.closeIcon} alt="close-icon" className='absolute top-4 right-4 h-4 w-4 cursor-pointer' onClick={() => setShowHotelReg(false)} />
                    <p className='text-2xl font-semibold mt-6'>Register Your Hotel</p>

                    {/* Hotel Name */}
                    <div className='w-full mt-4'>
                        <label htmlFor='name' className='font-medium text-gray-500'>Hotel Name</label>
                        <input id='name' onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder='Type Here' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required />
                    </div>

                    {/* Phone */}
                    <div className='w-full mt-4'>
                        <label htmlFor='contact' className='font-medium text-gray-500'>Phone (WhatsApp)</label>
                        <div className='flex mt-1'>
                            <span className='border border-r-0 border-gray-200 rounded-l px-3 py-2.5 bg-gray-50 text-gray-500 text-sm'>+91</span>
                            <input onChange={(e) => setContact(`91${e.target.value}`)} id='contact' type="tel" maxLength={10} placeholder='10 digit number' className='border border-gray-200 rounded-r w-full px-3 py-2.5 outline-indigo-500 font-light' required />
                        </div>
                    </div>

                    {/* State */}
                    <div className='w-full mt-4'>
                        <label htmlFor='state' className='font-medium text-gray-500'>State</label>
                        <select id='state' onChange={handleStateChange} value={state} className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required>
                            <option value="">Select State</option>
                            {states.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    {/* City */}
                    <div className='w-full mt-4'>
                        <label htmlFor='city' className='font-medium text-gray-500'>City</label>
                        <select id='city' onChange={(e) => setCity(e.target.value)} value={city} className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required disabled={!state}>
                            <option value="">{state ? 'Select City' : 'Select State First'}</option>
                            {cities.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>


                    {/* <div className='w-full mt-4'>
                        <label className='font-medium text-gray-500'>Pin Your Location</label>
                        <PinDropMap
                            city={city}
                            state={state}
                            lat={lat}
                            lng={lng}
                            onPinDrop={(lat, lng) => { setLat(lat); setLng(lng) }}
                        />
                    </div> */}

                    {/* Postal Code */}
                    <div className='w-full mt-4'>
                        <label htmlFor='postal' className='font-medium text-gray-500'>Postal Code</label>
                        <input id='postal' onChange={(e) => setPostalCode(e.target.value)} value={postalCode} type="text" maxLength={6} placeholder='e.g. 226022' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required />
                    </div>

                    {/* Address */}
                    <div className='w-full mt-4'>
                        <label htmlFor='address' className='font-medium text-gray-500'>Street Address</label>
                        <input id='address' onChange={(e) => setAddress(e.target.value)} value={address} type="text" placeholder='Building, Street, Area' className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required />
                    </div>

                    {/* {city && (
                        <div className='w-full mt-4'>
                            <label className='font-medium text-gray-500'>Pin Your Location</label>
                            <PinDropMap
                                city={city}
                                state={state}
                                lat={lat}
                                lng={lng}
                                onPinDrop={(lat, lng) => { setLat(lat); setLng(lng) }}
                            />
                        </div>
                    )} */}

                    {city && (
                        <LocationPicker
                            city={city}
                            state={state}
                            address={address}
                            postalCode={postalCode}
                            lat={lat}
                            lng={lng}
                            onPinDrop={(lat, lng) => { setLat(lat); setLng(lng) }}
                        />
                    )}

                    {/* Coordinates */}
                    {/* <div className='w-full mt-4'>
                        <label className='font-medium text-gray-500'>
                            Location Coordinates
                            <a href='https://maps.google.com' target='_blank' rel='noreferrer' className='text-indigo-400 text-xs ml-2'>
                                (Get from Google Maps ↗)
                            </a>
                        </label>
                        <p className='text-xs text-gray-400 mt-1 mb-2'>Open Google Maps → right click your location → copy coordinates</p>
                        <div className='flex gap-2'>
                            <input
                                type='number'
                                step='any'
                                placeholder='Latitude e.g. 26.83810'
                                value={lat || ''}
                                onChange={e => setLat(parseFloat(e.target.value))}
                                className='border border-gray-200 rounded w-full px-3 py-2.5 outline-indigo-500 font-light text-sm'
                            />
                            <input
                                type='number'
                                step='any'
                                placeholder='Longitude e.g. 80.93460'
                                value={lng || ''}
                                onChange={e => setLng(parseFloat(e.target.value))}
                                className='border border-gray-200 rounded w-full px-3 py-2.5 outline-indigo-500 font-light text-sm'
                            />
                        </div>
                    </div> */}

                    {/* Coordinates */}
                    {/* <div className='w-full mt-4'>
                        <label className='font-medium text-gray-500'>
                            Add Your Location
                            <a href='https://maps.google.com' target='_blank' rel='noreferrer' className='text-indigo-400 text-xs ml-2'>
                                (Get from Google Maps ↗)
                            </a>
                        </label>
                        <p className='text-xs text-gray-400 mt-1 mb-2'>
                            Open Google Maps → search your location → right click → copy coordinates → paste below
                        </p>
                        <input
                            type='text'
                            // placeholder='Paste coordinates e.g. 26.83945, 80.94231'
                            placeholder='e.g. 26.89964, 80.95967'
                            onChange={e => {
                                const val = e.target.value
                                const parts = val.split(',')
                                if (parts.length === 2) {
                                    const parsedLat = parseFloat(parts[0].trim())
                                    const parsedLng = parseFloat(parts[1].trim())
                                    if (!isNaN(parsedLat) && !isNaN(parsedLng)) {
                                        setLat(parsedLat)
                                        setLng(parsedLng)
                                    }
                                }
                            }}
                            className='border border-gray-200 rounded w-full px-3 py-2.5 outline-indigo-500 font-light text-sm'
                        />
                        {lat && lng && (
                            <p className='text-xs text-green-500 mt-1'>✓ Location set — {lat.toFixed(5)}, {lng.toFixed(5)}</p>
                        )}
                    </div> */}

                    {/* <button className='bg-indigo-500 hover:bg-indigo-600 transition-all text-white mr-auto px-6 py-2 rounded cursor-pointer mt-6'>
                        Register
                    </button> */}
                    <button disabled={loading} className='bg-indigo-500 hover:bg-indigo-600 transition-all text-white mr-auto px-6 py-2 rounded cursor-pointer mt-6 disabled:opacity-60'>
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default HotelReg
