// import React, { useState } from 'react'
// import Title from '../../components/Title'
// import { assets} from '../../assets/assets'
// import { useAppContext } from '../../context/AppContext'
// import { useEffect } from 'react'

// const Dashboard = () => {

//     const {currency,user,getToken,toast,axios}=useAppContext();

//     const [dashboardData,setDashboardData] = useState({
//         bookings:[],
//         totalBookings:0,
//         totalRevenue:0,
//     })

//     const fetchDashboardData = async()=>{
//         try {
//             const {data} = await axios.get('/api/bookings/hotel',{ headers: { Authorization: `Bearer ${await getToken()}` } })
//             if(data.success){
//                 setDashboardData(data.dashboardData)
//             }else{
//                 toast.error(data?.message || "Failed to fetch dashboard data")
//             }
//         } catch (error) {
//             toast.error(error.message || "Network error")
//         }
//     }

//     useEffect(()=>{
//         if(user){
//             fetchDashboardData()
//         }
//     },[user])

//     return (
//         <div>
//             <Title align='left' font='outfit' title='Dashboard' subTitle='Monitor your room listings,track bookings and analyze revenue-all in one place . Stay updated with real time insights to ensure smooth operations.' />
//             <div className='flex gap-4 my-8'>
//                 {/* total booking */}
//                 <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
//                     <img src={assets.totalBookingIcon} alt="" className='max-sm:hidden h-10'/>
//                     <div className='flex flex-col sm:ml-4 font-medium'>
//                         <p className='text-blue-500 text-lg'>Total Bookings</p>
//                         <p className='text-neutral-400 text-base'>{dashboardData.totalBookings}</p>
//                     </div>
//                 </div>
//                 {/* total revenue */}
//                 <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
//                     <img src={assets.totalRevenueIcon} alt="" className='max-sm:hidden h-10'/>
//                     <div className='flex flex-col sm:ml-4 font-medium'>
//                         <p className='text-blue-500 text-lg'>Total Revenue</p>
//                         <p className='text-neutral-400 text-base'>{currency} {dashboardData.totalRevenue}</p>
//                     </div>
//                 </div>
//             </div>
//             {/* recent booking */}
//             <h2 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h2>
//             <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
//                 <table className='w-full '>
//                     <thead className='bg-gray-50'>
//                         <tr>
//                             <th className='py-3 px-4 text-gray-800 font-medium'>User Name</th>
//                             <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room Name</th>
//                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Total Amount</th>
//                             <th className='py-3 px-4 text-gray-800 font-medium text-center'>Payment Status</th>
//                         </tr>
//                     </thead>
//                     <tbody className='text-sm'>
//                         {dashboardData.bookings.map((item,index)=>(
//                             <tr key={index} >
//                                 <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
//                                     {item.user.username}
//                                 </td>
//                                 <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
//                                     {item.room.roomType}
//                                 </td>
//                                 <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>
//                                     {currency} {item.totalPrice}
//                                 </td>
//                                 <td className='py-3 px-4 text-gray-700 border-t border-gray-300 flex'>
//                                     <button className={`py-1 px-3 text-xs rounded-full mx-auto ${item.isPaid ? 'bg-green-200 text-green-600':'bg-amber-200 text-yellow-600'}`}>
//                                         {item.isPaid ? 'Completed' : 'Pending'}
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     )
// }

// export default Dashboard

// import React, { useEffect, useState } from 'react'
// import Title from '../../components/Title'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const Dashboard = () => {
//     const { currency, user, getToken, axios } = useAppContext()
//     const [hotels, setHotels] = useState([])
//     const [selectedHotel, setSelectedHotel] = useState(null)
//     const [dashboardData, setDashboardData] = useState({ bookings: [], totalBookings: 0, totalRevenue: 0, totalOwnerEarnings: 0 })
//     const [loading, setLoading] = useState(false)

//     const fetchOwnerHotels = async () => {
//         try {
//             const { data } = await axios.get('/api/hotels/owner', { headers: { Authorization: `Bearer ${await getToken()}` } })
//             if (data.success) {
//                 setHotels(data.hotels)
//                 if (data.hotels.length > 0) setSelectedHotel(data.hotels[0])
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     const fetchDashboardData = async (hotelId) => {
//         setLoading(true)
//         try {
//             const url = hotelId ? `/api/bookings/hotel?hotelId=${hotelId}` : '/api/bookings/hotel'
//             const { data } = await axios.get(url, { headers: { Authorization: `Bearer ${await getToken()}` } })
//             if (data.success) setDashboardData(data.dashboardData)
//             else toast.error(data?.message || "Failed to fetch dashboard data")
//         } catch (error) {
//             toast.error(error.message)
//         } finally {
//             setLoading(false)
//         }
//     }
//     const handleDeleteHotel = async (hotelId) => {
//         if (!window.confirm("Are you sure you want to delete this hotel? All its rooms will also be deleted.")) return
//         try {
//             const { data } = await axios.delete(`/api/hotels/${hotelId}`, { headers: { Authorization: `Bearer ${await getToken()}` } })
//             if (data.success) {
//                 toast.success("Hotel deleted successfully")
//                 setSelectedHotel(null)
//                 fetchOwnerHotels()
//             } else toast.error(data.message)
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     useEffect(() => { if (user) fetchOwnerHotels() }, [user])
//     useEffect(() => { if (selectedHotel) fetchDashboardData(selectedHotel._id) }, [selectedHotel])

//     return (
//         <div>
//             <Title align='left' font='outfit' title='Dashboard' subTitle='Monitor your hotel listings, track bookings and analyze revenue.' />

//             {/* Hotel Selector */}
//             {hotels.length > 1 && (
//                 <div className='flex gap-3 mt-6 flex-wrap'>
//                     {hotels.map(hotel => (
//                         <button
//                             key={hotel._id}
//                             onClick={() => setSelectedHotel(hotel)}
//                             className={`px-4 py-2 rounded-full text-sm border transition-colors ${selectedHotel?._id === hotel._id ? 'bg-primary text-white border-primary' : 'text-gray-600 border-gray-300 hover:border-primary'}`}
//                         >
//                             {hotel.name}
//                         </button>
//                     ))}
//                     <button
//                         onClick={() => { setSelectedHotel(null); fetchDashboardData(null) }}
//                         className={`px-4 py-2 rounded-full text-sm border transition-colors ${!selectedHotel ? 'bg-primary text-white border-primary' : 'text-gray-600 border-gray-300 hover:border-primary'}`}
//                     >
//                         All Hotels
//                     </button>
//                 </div>
//             )}

//             {selectedHotel && (
//                 <div className='mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-start justify-between'>
//                     <div>
//                         <p className='text-blue-700 font-medium'>{selectedHotel.name}</p>
//                         <p className='text-blue-500 text-sm'>{selectedHotel.address}</p>
//                     </div>
//                     <button
//                         onClick={() => {
//                             const input = window.prompt(`This will permanently delete "${selectedHotel.name}" and all its rooms.\n\nType the hotel name to confirm:`)
//                             if (input === selectedHotel.name) {
//                                 handleDeleteHotel(selectedHotel._id)
//                             } else if (input !== null) {
//                                 toast.error("Hotel name did not match. Deletion cancelled.")
//                             }
//                         }}
//                         className='text-xs text-red-400 border border-red-300 px-3 py-1 rounded-full hover:bg-red-50 hover:text-red-600 transition-all'
//                     >
//                         Delete Hotel
//                     </button>
//                 </div>
//             )}

//             {loading ? (
//                 <div className='flex items-center justify-center h-40 text-gray-400'>Loading...</div>
//             ) : (
//                 <>
//                     {/* Stats */}
//                     <div className='flex gap-4 my-8 flex-wrap'>
//                         <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
//                             <div className='flex flex-col sm:ml-4 font-medium'>
//                                 <p className='text-blue-500 text-lg'>Total Bookings</p>
//                                 <p className='text-neutral-400 text-base'>{dashboardData.totalBookings}</p>
//                             </div>
//                         </div>
//                         <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
//                             <div className='flex flex-col sm:ml-4 font-medium'>
//                                 <p className='text-blue-500 text-lg'>Total Revenue</p>
//                                 <p className='text-neutral-400 text-base'>{currency} {dashboardData.totalRevenue}</p>
//                             </div>
//                         </div>
//                         <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
//                             <div className='flex flex-col sm:ml-4 font-medium'>
//                                 <p className='text-emerald-500 text-lg'>Your Earnings</p>
//                                 <p className='text-neutral-400 text-base'>{currency} {dashboardData.totalOwnerEarnings || 0}</p>
//                                 <p className='text-xs text-gray-400'>After 10% commission</p>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Recent Bookings */}
//                     <h2 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h2>
//                     <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
//                         <table className='w-full'>
//                             <thead className='bg-gray-50'>
//                                 <tr>
//                                     <th className='py-3 px-4 text-gray-800 font-medium'>User</th>
//                                     <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room</th>
//                                     {!selectedHotel && <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Hotel</th>}
//                                     <th className='py-3 px-4 text-gray-800 font-medium text-center'>Amount</th>
//                                     <th className='py-3 px-4 text-gray-800 font-medium text-center'>Status</th>
//                                 </tr>
//                             </thead>
//                             <tbody className='text-sm'>
//                                 {dashboardData.bookings.map((item, index) => (
//                                     <tr key={index}>
//                                         <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.user?.username}</td>
//                                         <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.room?.roomType}</td>
//                                         {!selectedHotel && <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.hotel?.name}</td>}
//                                         <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>{currency} {item.totalPrice}</td>
//                                         <td className='py-3 px-4 border-t border-gray-300'>
//                                             <button className={`py-1 px-3 text-xs rounded-full mx-auto block ${item.isPaid ? 'bg-green-200 text-green-600' : 'bg-amber-200 text-yellow-600'}`}>
//                                                 {item.isPaid ? 'Completed' : 'Pending'}
//                                             </button>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 </>
//             )}
//         </div>
//     )
// }

// export default Dashboard

import React, { useEffect, useState } from 'react'
import Title from '../../components/Title'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const INDIA_DATA = {
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Tirupati", "Rajahmundry"],
    "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat", "Tawang"],
    "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon"],
    "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga"],
    "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg"],
    "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Gandhinagar"],
    "Haryana": ["Faridabad", "Gurgaon", "Panipat", "Ambala", "Rohtak", "Hisar"],
    "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala", "Solan", "Mandi", "Kullu"],
    "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
    "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Thane"],
    "Manipur": ["Imphal", "Thoubal", "Bishnupur"],
    "Meghalaya": ["Shillong", "Tura", "Jowai"],
    "Mizoram": ["Aizawl", "Lunglei"],
    "Nagaland": ["Kohima", "Dimapur"],
    "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Puri"],
    "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer"],
    "Sikkim": ["Gangtok", "Namchi"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Khammam"],
    "Tripura": ["Agartala", "Udaipur"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Meerut", "Allahabad", "Ghaziabad", "Noida", "Bareilly", "Gorakhpur", "Mathura", "Ayodhya"],
    "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rishikesh", "Nainital"],
    "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Darjeeling"],
    "Delhi": ["New Delhi", "Dwarka", "Rohini", "Janakpuri", "Laxmi Nagar", "Saket", "Karol Bagh"],
    "Jammu & Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla"],
    "Ladakh": ["Leh", "Kargil"],
    "Chandigarh": ["Chandigarh"],
    "Puducherry": ["Puducherry", "Karaikal"],
    "Andaman & Nicobar": ["Port Blair", "Diglipur"],
    "Lakshadweep": ["Kavaratti"],
    "Dadra & Nagar Haveli": ["Silvassa"],
    "Daman & Diu": ["Daman", "Diu"],
}

const Dashboard = () => {
    const { currency, user, getToken, axios } = useAppContext()
    const [hotels, setHotels] = useState([])
    const [selectedHotel, setSelectedHotel] = useState(null)
    const [dashboardData, setDashboardData] = useState({ bookings: [], totalBookings: 0, totalRevenue: 0, totalOwnerEarnings: 0 })
    const [loading, setLoading] = useState(false)
    const [hotelRooms, setHotelRooms] = useState({})
    const [editLat, setEditLat] = useState('')
    const [editLng, setEditLng] = useState('')

    // Edit hotel state
    const [editingHotel, setEditingHotel] = useState(false)
    const [editName, setEditName] = useState('')
    const [editContact, setEditContact] = useState('')
    const [editState, setEditState] = useState('')
    const [editCity, setEditCity] = useState('')
    const [editPostal, setEditPostal] = useState('')
    const [editAddress, setEditAddress] = useState('')
    const [editLoading, setEditLoading] = useState(false)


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

    const fetchDashboardData = async (hotelId) => {
        setLoading(true)
        try {
            const url = hotelId ? `/api/bookings/hotel?hotelId=${hotelId}` : '/api/bookings/hotel'
            const { data } = await axios.get(url, { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) setDashboardData(data.dashboardData)
            else toast.error(data?.message || "Failed to fetch dashboard data")
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const fetchAllHotelRooms = async () => {
        try {
            const { data } = await axios.get('/api/rooms/owner', { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                const grouped = {}
                data.rooms.forEach(room => {
                    const hotelId = room.hotel._id
                    if (!grouped[hotelId]) grouped[hotelId] = []
                    grouped[hotelId].push(room)
                })
                setHotelRooms(grouped)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const handleDeleteHotel = async (hotelId) => {
        try {
            const { data } = await axios.delete(`/api/hotels/${hotelId}`, { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                toast.success("Hotel deleted successfully")
                setSelectedHotel(null)
                setEditingHotel(false)
                fetchOwnerHotels()
                fetchAllHotelRooms()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    const handleEditClick = () => {
        if (!selectedHotel) return
        // Pre-fill form with existing data
        setEditName(selectedHotel.name)
        setEditContact(selectedHotel.contact)
        setEditCity(selectedHotel.city)
        // setEditAddress(selectedHotel.address)
        // Extract just the street part (before first city mention)
        const parts = selectedHotel.address.split(',')
        setEditAddress(parts[0].trim())
        setEditState('')
        setEditPostal('')
        setEditingHotel(true)
        setEditLat(selectedHotel.lat || '')
        setEditLng(selectedHotel.lng || '')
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

    const handleEditSubmit = async (e) => {
        e.preventDefault()
        setEditLoading(true)
        try {
            // const fullAddress = editState
            //     ? `${editAddress}, ${editCity}, ${editState} - ${editPostal}`
            //     : editAddress

            const fullAddress = (editState && editPostal)
                ? `${editAddress}, ${editCity}, ${editState} - ${editPostal}`
                : `${editAddress}, ${editCity}`

            // const { lat, lng } = await getCoordinates(editAddress, editCity, editState || selectedHotel.city, editPostal)
            // const { lat, lng } = await getCoordinates(address, city, state, postalCode)
            const lat = editLat || null
            const lng = editLng || null
            const { data } = await axios.put(`/api/hotels/${selectedHotel._id}`, {
                name: editName,
                contact: editContact,
                address: fullAddress,
                city: editCity,
                lat,
                lng
            }, { headers: { Authorization: `Bearer ${await getToken()}` } })

            // if (data.success) {
            //     toast.success("Hotel updated successfully")
            //     setEditingHotel(false)
            //     fetchOwnerHotels()
            // } 
            if (data.success) {
                toast.success("Hotel updated successfully")
                setEditingHotel(false)
                const updatedHotels = await axios.get('/api/hotels/owner', { headers: { Authorization: `Bearer ${await getToken()}` } })
                if (updatedHotels.data.success) {
                    setHotels(updatedHotels.data.hotels)
                    const updated = updatedHotels.data.hotels.find(h => h._id === selectedHotel._id)
                    if (updated) setSelectedHotel(updated)
                }
            }
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setEditLoading(false)
        }
    }

    useEffect(() => {
        if (user) {
            fetchOwnerHotels()
            fetchAllHotelRooms()
        }
    }, [user])

    useEffect(() => { if (selectedHotel) fetchDashboardData(selectedHotel._id) }, [selectedHotel])

    const editCities = editState ? INDIA_DATA[editState] || [] : []

    return (
        <div>
            <Title align='left' font='outfit' title='Dashboard' subTitle='Monitor your hotel listings, track bookings and analyze revenue.' />

            {/* Hotel Selector */}
            {hotels.length > 1 && (
                <div className='flex gap-3 mt-6 flex-wrap'>
                    {hotels.map(hotel => (
                        <button key={hotel._id} onClick={() => { setSelectedHotel(hotel); setEditingHotel(false) }}
                            className={`px-4 py-2 rounded-full text-sm border transition-colors ${selectedHotel?._id === hotel._id ? 'bg-primary text-white border-primary' : 'text-gray-600 border-gray-300 hover:border-primary'}`}>
                            {hotel.name}
                        </button>
                    ))}
                    <button onClick={() => { setSelectedHotel(null); setEditingHotel(false); fetchDashboardData(null) }}
                        className={`px-4 py-2 rounded-full text-sm border transition-colors ${!selectedHotel ? 'bg-primary text-white border-primary' : 'text-gray-600 border-gray-300 hover:border-primary'}`}>
                        All Hotels
                    </button>
                </div>
            )}

            {/* Selected Hotel Info */}
            {selectedHotel && (
                <div className='mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg'>
                    <div className='flex items-start justify-between'>
                        <div>
                            <p className='text-blue-700 font-medium'>{selectedHotel.name}</p>
                            <p className='text-blue-500 text-sm'>{selectedHotel.address}</p>
                            {selectedHotel.lat && <p className='text-xs text-blue-300 mt-1'>📍 Coordinates saved</p>}
                            {!selectedHotel.lat && <p className='text-xs text-amber-400 mt-1'>⚠ No coordinates — edit hotel to add map</p>}
                        </div>
                        <div className='flex gap-2'>
                            <button
                                onClick={handleEditClick}
                                className='text-xs text-blue-500 border border-blue-300 px-3 py-1 rounded-full hover:bg-blue-50 transition-all'
                            >
                                Edit Hotel
                            </button>
                            <button
                                onClick={() => {
                                    const input = window.prompt(`This will permanently delete "${selectedHotel.name}" and all its rooms.\n\nType the hotel name to confirm:`)
                                    if (input === selectedHotel.name) {
                                        handleDeleteHotel(selectedHotel._id)
                                    } else if (input !== null) {
                                        toast.error("Hotel name did not match. Deletion cancelled.")
                                    }
                                }}
                                className='text-xs text-red-400 border border-red-300 px-3 py-1 rounded-full hover:bg-red-50 hover:text-red-600 transition-all'
                            >
                                Delete Hotel
                            </button>
                        </div>
                    </div>

                    {/* Edit Form */}
                    {editingHotel && (
                        <form onSubmit={handleEditSubmit} className='mt-4 pt-4 border-t border-blue-100 grid grid-cols-1 sm:grid-cols-2 gap-3'>
                            <div>
                                <label className='text-xs text-gray-500'>Hotel Name</label>
                                <input value={editName} onChange={e => setEditName(e.target.value)} className='border border-gray-200 rounded w-full px-3 py-2 mt-1 text-sm outline-indigo-400' required />
                            </div>
                            <div>
                                <label className='text-xs text-gray-500'>Contact</label>
                                <input value={editContact} onChange={e => setEditContact(e.target.value)} className='border border-gray-200 rounded w-full px-3 py-2 mt-1 text-sm outline-indigo-400' required />
                            </div>
                            <div>
                                <label className='text-xs text-gray-500'>State (select to update location)</label>
                                <select value={editState} onChange={e => { setEditState(e.target.value); setEditCity('') }} className='border border-gray-200 rounded w-full px-3 py-2 mt-1 text-sm outline-indigo-400'>
                                    <option value="">Keep existing</option>
                                    {Object.keys(INDIA_DATA).sort().map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className='text-xs text-gray-500'>City</label>
                                {editState ? (
                                    <select value={editCity} onChange={e => setEditCity(e.target.value)} className='border border-gray-200 rounded w-full px-3 py-2 mt-1 text-sm outline-indigo-400' required>
                                        <option value="">Select City</option>
                                        {editCities.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                ) : (
                                    <input value={editCity} onChange={e => setEditCity(e.target.value)} className='border border-gray-200 rounded w-full px-3 py-2 mt-1 text-sm outline-indigo-400' required />
                                )}
                            </div>
                            {editState && (
                                <div>
                                    <label className='text-xs text-gray-500'>Postal Code</label>
                                    <input value={editPostal} onChange={e => setEditPostal(e.target.value)} maxLength={6} className='border border-gray-200 rounded w-full px-3 py-2 mt-1 text-sm outline-indigo-400' required />
                                </div>
                            )}
                            <div className={editState ? '' : 'sm:col-span-2'}>
                                <label className='text-xs text-gray-500'>Street Address</label>
                                <input value={editAddress} onChange={e => setEditAddress(e.target.value)} className='border border-gray-200 rounded w-full px-3 py-2 mt-1 text-sm outline-indigo-400' required />
                            </div>

                            <div className='sm:col-span-2'>
                                <label className='text-xs text-gray-500'>
                                    Coordinates
                                    <a href='https://maps.google.com' target='_blank' rel='noreferrer' className='text-indigo-400 text-xs ml-2'>(Get from Google Maps ↗)</a>
                                </label>
                                <p className='text-xs text-gray-400 mb-1'>Right click your location on Google Maps → copy coordinates</p>
                                <div className='flex gap-2'>
                                    <input
                                        type='number'
                                        step='any'
                                        placeholder='Latitude'
                                        value={editLat || ''}
                                        onChange={e => setEditLat(parseFloat(e.target.value))}
                                        className='border border-gray-200 rounded w-full px-3 py-2 text-sm outline-indigo-400'
                                    />
                                    <input
                                        type='number'
                                        step='any'
                                        placeholder='Longitude'
                                        value={editLng || ''}
                                        onChange={e => setEditLng(parseFloat(e.target.value))}
                                        className='border border-gray-200 rounded w-full px-3 py-2 text-sm outline-indigo-400'
                                    />
                                </div>
                            </div>



                            <div className='sm:col-span-2 flex gap-3 mt-1'>
                                <button type='submit' disabled={editLoading} className='bg-primary text-white px-5 py-1.5 rounded text-sm disabled:opacity-50'>
                                    {editLoading ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button type='button' onClick={() => setEditingHotel(false)} className='border border-gray-300 text-gray-600 px-5 py-1.5 rounded text-sm'>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            )}

            {loading ? (
                <div className='flex items-center justify-center h-40 text-gray-400'>Loading...</div>
            ) : (
                <>
                    {/* Stats */}
                    <div className='flex gap-4 my-8 flex-wrap'>
                        <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
                            <div className='flex flex-col sm:ml-4 font-medium'>
                                <p className='text-blue-500 text-lg'>Total Bookings</p>
                                <p className='text-neutral-400 text-base'>{dashboardData.totalBookings}</p>
                            </div>
                        </div>
                        <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
                            <div className='flex flex-col sm:ml-4 font-medium'>
                                <p className='text-blue-500 text-lg'>Total Revenue</p>
                                <p className='text-neutral-400 text-base'>{currency} {dashboardData.totalRevenue}</p>
                            </div>
                        </div>
                        <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
                            <div className='flex flex-col sm:ml-4 font-medium'>
                                <p className='text-emerald-500 text-lg'>Your Earnings</p>
                                <p className='text-neutral-400 text-base'>{currency} {dashboardData.totalOwnerEarnings || 0}</p>
                                <p className='text-xs text-gray-400'>After 10% commission</p>
                            </div>
                        </div>
                    </div>

                    {/* Recent Bookings */}
                    <h2 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h2>
                    <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
                        <table className='w-full'>
                            <thead className='bg-gray-50'>
                                <tr>
                                    <th className='py-3 px-4 text-gray-800 font-medium'>User</th>
                                    <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room</th>
                                    {!selectedHotel && <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Hotel</th>}
                                    <th className='py-3 px-4 text-gray-800 font-medium text-center'>Amount</th>
                                    <th className='py-3 px-4 text-gray-800 font-medium text-center'>Status</th>
                                </tr>
                            </thead>
                            <tbody className='text-sm'>
                                {dashboardData.bookings.map((item, index) => (
                                    <tr key={index}>
                                        <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.user?.username}</td>
                                        <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.room?.roomType}</td>
                                        {!selectedHotel && <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.hotel?.name}</td>}
                                        <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>{currency} {item.totalPrice}</td>
                                        <td className='py-3 px-4 border-t border-gray-300'>
                                            {/* <button className={`py-1 px-3 text-xs rounded-full mx-auto block ${item.isPaid ? 'bg-green-200 text-green-600' : 'bg-amber-200 text-yellow-600'}`}>
                                                {item.isPaid ? 'Completed' : 'Pending'}
                                            </button> */}
                                            {/* <button className={`py-1 px-3 text-xs rounded-full mx-auto block ${item.status === 'cancelled' ? 'bg-red-100 text-red-500' :
                                                    item.status === 'cancel_requested' ? 'bg-amber-100 text-amber-600' :
                                                        item.isPaid ? 'bg-green-200 text-green-600' :
                                                            'bg-amber-200 text-yellow-600'
                                                }`}>
                                                {item.status === 'cancelled' ? 'Refunded' :
                                                    item.status === 'cancel_requested' ? 'Refund Pending' :
                                                        item.isPaid ? 'Completed' : 'Pending'}
                                            </button> */}
                                            <button className={`py-1 px-3 text-xs rounded-full mx-auto block ${item.status === 'cancelled' ? 'bg-red-100 text-red-500' :
                                                    item.status === 'cancel_requested' ? 'bg-amber-100 text-amber-600' :
                                                        item.isPaid ? 'bg-green-200 text-green-600' :
                                                            'bg-amber-200 text-yellow-600'
                                                }`}>
                                                {item.status === 'cancelled' ? 'Cancelled' :
                                                    item.status === 'cancel_requested' ? 'Refund Pending' :
                                                        item.isPaid ? 'Completed' : 'Pending'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Hotels & Rooms Breakdown */}
                    <h2 className='text-xl text-blue-950/70 font-medium mt-10 mb-5'>My Hotels & Rooms</h2>
                    <div className='flex flex-col gap-4 max-w-3xl'>
                        {hotels.map(hotel => (
                            <div key={hotel._id} className='border border-gray-200 rounded-lg overflow-hidden'>
                                <div className='bg-gray-50 px-4 py-3 flex items-center justify-between'>
                                    <div>
                                        <p className='font-medium text-gray-800'>{hotel.name}</p>
                                        <p className='text-xs text-gray-400'>{hotel.city} • {hotel.address}</p>
                                    </div>
                                    <span className='text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full'>
                                        {hotelRooms[hotel._id]?.length || 0} rooms
                                    </span>
                                </div>
                                {hotelRooms[hotel._id]?.length > 0 ? (
                                    <table className='w-full text-sm'>
                                        <thead className='bg-white border-t border-gray-100'>
                                            <tr>
                                                <th className='py-2 px-4 text-gray-600 font-medium text-left'>Room Type</th>
                                                <th className='py-2 px-4 text-gray-600 font-medium text-center'>Price/Night</th>
                                                <th className='py-2 px-4 text-gray-600 font-medium text-center'>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {hotelRooms[hotel._id].map((room, i) => (
                                                <tr key={i} className='border-t border-gray-100'>
                                                    <td className='py-2 px-4 text-gray-700'>{room.roomType}</td>
                                                    <td className='py-2 px-4 text-gray-700 text-center'>{currency}{room.pricePerNight}</td>
                                                    <td className='py-2 px-4 text-center'>
                                                        <span className={`text-xs px-2 py-1 rounded-full ${room.isAvailable ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                                                            {room.isAvailable ? 'Available' : 'Unavailable'}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <p className='text-sm text-gray-400 px-4 py-3'>No rooms added yet</p>
                                )}
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default Dashboard
