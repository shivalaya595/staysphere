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

const SearchControl = ({ onPinDrop, initialQuery }) => {
    const map = useMap()
    useEffect(() => {
        const provider = new OpenStreetMapProvider()
        const searchControl = new GeoSearchControl({
            provider,
            style: 'bar',
            showMarker: false,
            showPopup: false,
            autoClose: true,
            animateZoom: true,
            keepResult: true,
            searchLabel: 'Search your location...',
        })
        map.addControl(searchControl)
        if (initialQuery) {
            setTimeout(async () => {
                const results = await provider.search({ query: initialQuery })
                if (results.length > 0) map.flyTo([results[0].y, results[0].x], 16)
            }, 500)
        }
        map.on('geosearch/showlocation', (result) => {
            onPinDrop(result.location.y, result.location.x)
        })
        return () => map.removeControl(searchControl)
    }, [map])
    return null
}

const ClickHandler = ({ onPinDrop }) => {
    useMapEvents({
        click(e) { onPinDrop(e.latlng.lat, e.latlng.lng) }
    })
    return null
}

const LocationPicker = ({ city, state, address, postalCode, onPinDrop, lat, lng }) => {
    const [mode, setMode] = useState('map') // 'map' or 'google'
    const [center, setCenter] = useState([20.5937, 78.9629])
    const [mapKey, setMapKey] = useState(0)
    const [googleLink, setGoogleLink] = useState('')

    const initialQuery = `${address ? address + ', ' : ''}${city}, ${state}, ${postalCode}, India`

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
            } catch (err) { }
        }
        geocode()
    }, [city, state])

    // const handleGoogleLink = (url) => {
    //     setGoogleLink(url)
    //     const patterns = [
    //         /@(-?\d+\.\d+),(-?\d+\.\d+)/,
    //         /\?q=(-?\d+\.\d+),(-?\d+\.\d+)/,
    //         /ll=(-?\d+\.\d+),(-?\d+\.\d+)/,
    //         /place\/.*\/@(-?\d+\.\d+),(-?\d+\.\d+)/
    //     ]
    //     for (const pattern of patterns) {
    //         const match = url.match(pattern)
    //         if (match) {
    //             onPinDrop(parseFloat(match[1]), parseFloat(match[2]))
    //             break
    //         }
    //     }
    // }

    const handleGoogleLink = (url) => {
        setGoogleLink(url)

        // Check if user pasted raw coordinates like "26.8996, 80.9596"
        const rawCoords = url.match(/^(-?\d+\.\d+),\s*(-?\d+\.\d+)$/)
        if (rawCoords) {
            onPinDrop(parseFloat(rawCoords[1]), parseFloat(rawCoords[2]))
            return
        }

        // Google Maps URL patterns
        const patterns = [
            /@(-?\d+\.\d+),(-?\d+\.\d+)/,
            /\?q=(-?\d+\.\d+),(-?\d+\.\d+)/,
            /ll=(-?\d+\.\d+),(-?\d+\.\d+)/,
            /place\/.*\/@(-?\d+\.\d+),(-?\d+\.\d+)/
        ]
        for (const pattern of patterns) {
            const match = url.match(pattern)
            if (match) {
                onPinDrop(parseFloat(match[1]), parseFloat(match[2]))
                return
            }
        }
    }
    return (
        <div className='w-full mt-4'>
            <label className='font-medium text-gray-500'>Pin Your Location</label>

            {/* Toggle */}
            <div className='flex gap-2 mt-2 mb-3'>
                <button type='button'
                    onClick={() => setMode('map')}
                    className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${mode === 'map' ? 'bg-indigo-500 text-white border-indigo-500' : 'text-gray-500 border-gray-300 hover:border-indigo-400'}`}>
                    📍 Pin on Map
                </button>
                <button type='button'
                    onClick={() => setMode('google')}
                    className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${mode === 'google' ? 'bg-indigo-500 text-white border-indigo-500' : 'text-gray-500 border-gray-300 hover:border-indigo-400'}`}>
                    🔗 Google Maps Link
                </button>
            </div>

            {/* Map Mode */}
            {mode === 'map' && (
                <div>
                    <p className='text-xs text-gray-400 mb-1'>Search your area or click directly on the map to drop a pin</p>
                    <div className='w-full h-72 rounded-lg overflow-hidden border border-gray-200'>
                        <MapContainer key={mapKey} center={center} zoom={14} style={{ height: '100%', width: '100%' }} scrollWheelZoom={true}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <SearchControl onPinDrop={onPinDrop} initialQuery={initialQuery} />
                            <ClickHandler onPinDrop={onPinDrop} />
                            {lat && lng && <Marker position={[lat, lng]} />}
                        </MapContainer>
                    </div>
                    {lat && lng
                        ? <p className='text-xs text-green-500 mt-1'>✓ Location pinned successfully</p>
                        : <p className='text-xs text-amber-500 mt-1'>⚠ Search or click the map to set your location</p>
                    }
                </div>
            )}

            {/* Google Maps Link Mode */}
            {mode === 'google' && (
                <div>
                    <div className='mb-3'>
                        <a href='https://maps.google.com' target='_blank' rel='noreferrer'
                            className='inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-all'>
                            <img src='https://www.google.com/favicon.ico' className='w-4 h-4' />
                            Open Google Maps
                        </a>
                        <p className='text-xs text-gray-400 mt-2'>
                            Find your hotel → tap <strong>Share</strong> → <strong>Copy Link</strong> → paste below
                        </p>
                    </div>
                    {/* <div className='flex items-center gap-2 mb-2 p-2 bg-indigo-50 border border-indigo-100 rounded-lg'>
                        
                        <p className='text-xs text-gray-600'>
                            <a href='https://maps.google.com' target='_blank' rel='noreferrer' className='text-indigo-500 font-semibold underline'>
                                Open Google Maps ↗
                            </a>
                            <div className='py-[10px]'>{' '} find your hotel → tap <strong>Share</strong> → <strong>Copy Link</strong> → paste below</div>
                        </p>
                    </div> */}
                    <input
                        type='text'
                        value={googleLink}
                        onChange={e => handleGoogleLink(e.target.value)}
                        placeholder='Paste Google Maps link here...'
                        className='border border-gray-200 rounded w-full px-3 py-2.5 outline-indigo-500 font-light text-sm'
                    />
                    {lat && lng
                        ? <p className='text-xs text-green-500 mt-1'>✓ Location detected successfully</p>
                        : <p className='text-xs text-amber-500 mt-1'>⚠ Paste a valid Google Maps link</p>
                    }
                </div>
            )}
        </div>
    )
}

export default LocationPicker
