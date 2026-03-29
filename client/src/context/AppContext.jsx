// import axios from "axios"
// import { createContext, useContext, useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { useUser, useAuth } from "@clerk/clerk-react"
// import { toast } from "react-hot-toast"

// axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL

// const AppContext = createContext()

// export const AppProvider = ({ children }) => {
//     const currency = import.meta.env.VITE_CURRENCY || "$"
//     const navigate = useNavigate()
//     const { user } = useUser()
//     const { getToken } = useAuth()
//     const [isOwner, setIsOwner] = useState(false)
//     const [showHotelReg, setShowHotelReg] = useState(false)
//     const [searchedCities, setSearchedCities] = useState([])
//     const [rooms, setRooms] = useState([])

//     const fetchRooms = async () => {
//         try {
//             const { data } = await axios.get('/api/rooms')
//             if (data.success) {
//                 setRooms(data.rooms)
//             } else {
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     const fetchUser = async () => {
//         try {
//             const {data} = await axios.get('/api/user', { headers: { Authorization: `Bearer ${await getToken()}` } })
//             if (data.success) {
//                 setIsOwner(data.user.role === "hotelOwner")
//                 setSearchedCities(data.user.recentSearchedCities)  
//             } else {
//                 // retry fetching user details after 5 sec 
//                 setTimeout(() => (
//                     fetchUser()
//                 ), 5000)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     useEffect(() => {
//         if (user) {
//             fetchUser()
//         }
//     }, [user])





//     useEffect(() => {
//         fetchRooms()
//     }, [])

//     const value = {
//         currency, navigate, user, getToken, isOwner, setIsOwner, axios, showHotelReg, setShowHotelReg, searchedCities, setSearchedCities, rooms, setRooms
//     }

//     return (
//         <AppContext.Provider value={value}>
//             {children}
//         </AppContext.Provider>
//     )
// }
// export const useAppContext = () => useContext(AppContext)
import axios from "axios"
import { createContext, useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useUser, useAuth } from "@clerk/clerk-react"
import { toast } from "react-hot-toast"

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL

const AppContext = createContext()

export const AppProvider = ({ children }) => {
    const currency = import.meta.env.VITE_CURRENCY || "$"
    const navigate = useNavigate()
    const { user } = useUser()
    const { getToken } = useAuth()
    const [isOwner, setIsOwner] = useState(false)
    const [isAdmin, setIsAdmin] = useState(false)
    const [showHotelReg, setShowHotelReg] = useState(false)
    const [searchedCities, setSearchedCities] = useState([])
    const [rooms, setRooms] = useState([])
    const [hotels, setHotels] = useState([])

    const fetchRooms = async () => {
        try {
            const { data } = await axios.get('/api/rooms')
            if (data.success) setRooms(data.rooms)
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    const fetchHotels = async () => {
        try {
            const { data } = await axios.get('/api/hotels')
            if (data.success) setHotels(data.hotels)
        } catch (error) {
            console.log(error.message)
        }
    }

    const fetchUser = async () => {
        try {
            const { data } = await axios.get('/api/user', { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                setIsOwner(data.user.role === "hotelOwner")
                setIsAdmin(data.user.role === "admin")
                setSearchedCities(data.user.recentSearchedCities)
            } else {
                setTimeout(() => fetchUser(), 5000)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => { if (user) fetchUser() }, [user])
    useEffect(() => { fetchRooms(); fetchHotels() }, [])

    // const value = {
    //     currency, navigate, user, getToken, isOwner, setIsOwner,
    //     axios, showHotelReg, setShowHotelReg, searchedCities,
    //     setSearchedCities, rooms, setRooms, hotels, setHotels, fetchHotels
    // }
    const value = {
        currency, navigate, user, getToken, isOwner, setIsOwner,
        axios, showHotelReg, setShowHotelReg, searchedCities,
        setSearchedCities, rooms, setRooms, hotels, setHotels, fetchHotels, isAdmin
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => useContext(AppContext)
