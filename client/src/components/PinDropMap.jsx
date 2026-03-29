// import React, { useEffect, useState } from 'react'
// import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
// import 'leaflet/dist/leaflet.css'
// import L from 'leaflet'

// delete L.Icon.Default.prototype._getIconUrl
// L.Icon.Default.mergeOptions({
//     iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
//     iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
//     shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
// })

// // Inner component to handle map click events
// const ClickHandler = ({ onPinDrop }) => {
//     useMapEvents({
//         click(e) {
//             onPinDrop(e.latlng.lat, e.latlng.lng)
//         }
//     })
//     return null
// }

// const PinDropMap = ({ city, state, postalCode, onPinDrop, lat, lng }) => {
//     const [center, setCenter] = useState([20.5937, 78.9629]) // India center default
//     const [mapKey, setMapKey] = useState(0)

//     // useEffect(() => {
//     //     if (!city) return
//     //     const geocode = async () => {
//     //         try {
//     //             const encoded = encodeURIComponent(`${city}, ${state}, India`)
//     //             const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&limit=1`)
//     //             const data = await res.json()
//     //             if (data.length > 0) {
//     //                 setCenter([parseFloat(data[0].lat), parseFloat(data[0].lon)])
//     //                 setMapKey(prev => prev + 1) // force map re-center
//     //             }
//     //         } catch (err) {}
//     //     }
//     //     geocode()
//     // }, [city, state])
//     useEffect(() => {
//         if (!city) return
//         const geocode = async () => {
//             try {
//                 // Try postal code first for more precise centering, then city
//                 const queries = postalCode
//                     ? [`${postalCode}, India`, `${city}, ${state}, India`]
//                     : [`${city}, ${state}, India`]

//                 for (const query of queries) {
//                     const encoded = encodeURIComponent(query)
//                     const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&limit=1`)
//                     const data = await res.json()
//                     if (data.length > 0) {
//                         setCenter([parseFloat(data[0].lat), parseFloat(data[0].lon)])
//                         setMapKey(prev => prev + 1)
//                         return
//                     }
//                 }
//             } catch (err) { }
//         }
//         geocode()
//     }, [city, state, postalCode])

//     return (
//         <div className='w-full mt-2'>
//             {/* <p className='text-xs text-gray-400 mb-1'>📍 Click on the map to drop a pin at your exact hotel location</p> */}
//             <p className='text-xs text-gray-400 mb-1'>
//                 📍 Use <strong>+</strong> to zoom in to your street, then click on your exact building location
//             </p>
//             <div className='w-full h-80 rounded-lg overflow-hidden border border-gray-200'>
//                 <MapContainer
//                     key={mapKey}
//                     center={center}
//                     // zoom={14}
//                     // zoom={postalCode ? 16 : 13}
//                     zoom={postalCode ? 17 : 13}
//                     style={{ height: '100%', width: '100%' }}
//                     scrollWheelZoom={false}
//                 >
//                     <TileLayer
//                         attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//                         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                     />
//                     <ClickHandler onPinDrop={onPinDrop} />
//                     {lat && lng && (
//                         <Marker position={[lat, lng]} />
//                     )}
//                 </MapContainer>
//             </div>
//             {lat && lng ? (
//                 <p className='text-xs text-green-500 mt-1'>✓ Pin dropped at {lat.toFixed(5)}, {lng.toFixed(5)}</p>
//             ) : (
//                 <p className='text-xs text-amber-500 mt-1'>⚠ No pin dropped yet — click the map to set your location</p>
//             )}
//         </div>
//     )
// }

// export default PinDropMap

import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet'
import { GeoSearchControl, OpenStreetMapProvider } from 'leaflet-geosearch'
import 'leaflet/dist/leaflet.css'
import 'leaflet-geosearch/dist/geosearch.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Search control component
const SearchControl = ({ onPinDrop }) => {
    const map = useMap()

    useEffect(() => {
        const provider = new OpenStreetMapProvider()
        const searchControl = new GeoSearchControl({
            provider,
            style: 'bar',
            showMarker: false,
            showPopup: false,
            autoClose: true,
            retainZoomLevel: false,
            animateZoom: true,
            keepResult: true,
            searchLabel: 'Search your location...',
        })

        map.addControl(searchControl)

        map.on('geosearch/showlocation', (result) => {
            onPinDrop(result.location.y, result.location.x)
        })

        return () => {
            map.removeControl(searchControl)
        }
    }, [map])

    return null
}

// Click handler to drop pin
const ClickHandler = ({ onPinDrop }) => {
    useMapEvents({
        click(e) {
            onPinDrop(e.latlng.lat, e.latlng.lng)
        }
    })
    return null
}

const PinDropMap = ({ city, state, onPinDrop, lat, lng }) => {
    const [center, setCenter] = useState([20.5937, 78.9629])
    const [mapKey, setMapKey] = useState(0)

    useEffect(() => {
        if (!city) return
        const geocode = async () => {
            try {
                const encoded = encodeURIComponent(`${city}, ${state}, India`)
                const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&limit=1`)
                const data = await res.json()
                if (data.length > 0) {
                    setCenter([parseFloat(data[0].lat), parseFloat(data[0].lon)])
                    setMapKey(prev => prev + 1)
                }
            } catch (err) {}
        }
        geocode()
    }, [city, state])

    return (
        <div className='w-full mt-2'>
            <p className='text-xs text-gray-400 mb-1'>
                🔍 Search your address in the box, or click directly on the map to drop a pin
            </p>
            <div className='w-full h-72 rounded-lg overflow-hidden border border-gray-200'>
                <MapContainer
                    key={mapKey}
                    center={center}
                    zoom={14}
                    style={{ height: '100%', width: '100%' }}
                    scrollWheelZoom={true}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <SearchControl onPinDrop={onPinDrop} />
                    <ClickHandler onPinDrop={onPinDrop} />
                    {lat && lng && (
                        <Marker position={[lat, lng]} />
                    )}
                </MapContainer>
            </div>
            {lat && lng ? (
                <p className='text-xs text-green-500 mt-1'>✓ Pin dropped — {lat.toFixed(5)}, {lng.toFixed(5)}</p>
            ) : (
                <p className='text-xs text-amber-500 mt-1'>⚠ Search or click the map to set your exact location</p>
            )}
        </div>
    )
}

export default PinDropMap
