// import React, { useEffect, useState } from 'react'
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
// import 'leaflet/dist/leaflet.css'
// import L from 'leaflet'

// delete L.Icon.Default.prototype._getIconUrl
// L.Icon.Default.mergeOptions({
//     iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
//     iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
//     shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
// })

// const HotelMap = ({ address, hotelName, city }) => {
//     const [coords, setCoords] = useState(null)
//     const [loading, setLoading] = useState(true)
//     const [error, setError] = useState(false)

//     useEffect(() => {
//         if (!address) return
//         const geocode = async () => {
//             try {
//                 const queries = [address, `${city}, India`]
//                 for (const query of queries) {
//                     const encoded = encodeURIComponent(query)
//                     const res = await fetch(
//                         `https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&limit=1`,
//                         { headers: { 'Accept-Language': 'en' } }
//                     )
//                     const data = await res.json()
//                     if (data.length > 0) {
//                         setCoords({ lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) })
//                         setLoading(false)
//                         return
//                     }
//                 }
//                 setError(true)
//             } catch (err) {
//                 setError(true)
//             } finally {
//                 setLoading(false)
//             }
//         }
//         geocode()
//     }, [address, city])

//     if (loading) return (
//         <div className='w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm'>
//             Loading map...
//         </div>
//     )

//     if (error || !coords) return (
//         <div className='w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm'>
//             Map not available for this address
//         </div>
//     )

//     return (
//         <div className='w-full h-72 rounded-xl overflow-hidden border border-gray-200 shadow-sm z-0'>
//             <MapContainer
//                 center={[coords.lat, coords.lng]}
//                 zoom={15}
//                 style={{ height: '100%', width: '100%' }}
//                 scrollWheelZoom={false}
//             >
//                 <TileLayer
//                     attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//                     url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                 />
//                 <Marker position={[coords.lat, coords.lng]}>
//                     <Popup>
//                         <strong>{hotelName}</strong><br />{address}
//                     </Popup>
//                 </Marker>
//             </MapContainer>
//         </div>
//     )
// }

// export default HotelMap

import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const HotelMap = ({ lat, lng, hotelName, address }) => {
    if (!lat || !lng) return (
        <div className='w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm'>
            Map not available
        </div>
    )

    return (
        <div className='w-full h-72 rounded-xl overflow-hidden border border-gray-200 shadow-sm'>
            <MapContainer
                center={[lat, lng]}
                zoom={16}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[lat, lng]}>
                    <Popup>
                        <strong>{hotelName}</strong><br />{address}
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    )
}

export default HotelMap
