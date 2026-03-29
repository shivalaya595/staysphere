import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AdminBookings = () => {
    const { axios, getToken, currency } = useAppContext()
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all') // all | paid | unpaid
    const [dateFilter, setDateFilter] = useState('all') // all | today | week | month

    const fetchBookings = async () => {
        try {
            const { data } = await axios.get('/api/admin/bookings', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setBookings(data.bookings)
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this booking?')) return
        try {
            const { data } = await axios.delete(`/api/admin/bookings/${id}`, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success(data.message)
                fetchBookings()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    const handleTogglePaid = async (id, currentStatus) => {
        try {
            const { data } = await axios.put(`/api/admin/bookings/${id}/status`, { isPaid: !currentStatus }, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success('Booking status updated')
                fetchBookings()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => { fetchBookings() }, [])

    // const filtered = bookings.filter(b => {
    //     const matchSearch =
    //         b.user?.username?.toLowerCase().includes(search.toLowerCase()) ||
    //         b.hotel?.name?.toLowerCase().includes(search.toLowerCase())
    //     const matchFilter =
    //         filter === 'all' || (filter === 'paid' ? b.isPaid : !b.isPaid)
    //     return matchSearch && matchFilter
    // })
    const filtered = bookings.filter(b => {
        const matchSearch =
            b.user?.username?.toLowerCase().includes(search.toLowerCase()) ||
            b.hotel?.name?.toLowerCase().includes(search.toLowerCase())
        const matchFilter =
            filter === 'all' || (filter === 'paid' ? b.isPaid : !b.isPaid)

        const now = new Date()
        const bookingDate = new Date(b.createdAt)
        const matchDate =
            dateFilter === 'all' ? true :
                dateFilter === 'today' ? bookingDate.toDateString() === now.toDateString() :
                    dateFilter === 'week' ? (now - bookingDate) <= 7 * 24 * 60 * 60 * 1000 :
                        dateFilter === 'month' ? (now - bookingDate) <= 30 * 24 * 60 * 60 * 1000 : true

        return matchSearch && matchFilter && matchDate
    })

    return (
        <div>
            <div className='mb-6'>
                <h1 className='text-2xl font-bold text-gray-800'>Manage Bookings</h1>
                <p className='text-gray-500 text-sm mt-1'>View, update payment status, or remove bookings</p>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
                <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
                    <input
                        type='text'
                        placeholder='Search by user or hotel...'
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className='border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-indigo-400 w-64'
                    />
                    {/* <div className='flex items-center gap-2'>
                        {['all', 'paid', 'unpaid'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${filter === f ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                            >
                                {f}
                            </button>
                        ))}
                        <span className='text-sm text-gray-400 ml-2'>{filtered.length} bookings</span>
                    </div> */}
                    <div className='flex flex-wrap items-center gap-2'>
                        {['all', 'paid', 'unpaid'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${filter === f ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                            >
                                {f}
                            </button>
                        ))}
                        <div className='w-px h-4 bg-gray-200 mx-1' />
                        {[{ key: 'all', label: 'All Time' }, { key: 'today', label: 'Today' }, { key: 'week', label: 'Last Week' }, { key: 'month', label: 'Last Month' }].map(d => (
                            <button
                                key={d.key}
                                onClick={() => setDateFilter(d.key)}
                                className={`text-xs px-3 py-1.5 rounded-full transition-colors ${dateFilter === d.key ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                            >
                                {d.label}
                            </button>
                        ))}
                        <span className='text-sm text-gray-400 ml-2'>{filtered.length} bookings</span>
                    </div>
                </div>

                {loading ? (
                    <div className='text-center py-12 text-gray-400'>Loading bookings...</div>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='w-full text-sm text-left'>
                            <thead>
                                <tr className='border-b border-gray-100'>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>User</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Hotel</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Room</th>
                                    {/* <th className='py-3 px-3 text-gray-500 font-medium'>Check In</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Check Out</th> */}
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Check In</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Check Out</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Days</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Amount</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Status</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium text-center'>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((b) => (
                                    <tr key={b._id} className='border-b border-gray-50 hover:bg-gray-50 transition-colors'>
                                        <td className='py-3 px-3'>
                                            <div className='flex items-center gap-2'>
                                                <img src={b.user?.image} alt='' className='w-6 h-6 rounded-full object-cover' />
                                                <span className='text-gray-700'>{b.user?.username}</span>
                                            </div>
                                        </td>
                                        <td className='py-3 px-3 text-gray-600'>{b.hotel?.name}</td>
                                        <td className='py-3 px-3 text-gray-500'>{b.room?.roomType}</td>
                                        {/* <td className='py-3 px-3 text-gray-400'>{new Date(b.checkInDate).toLocaleDateString()}</td>
                                        <td className='py-3 px-3 text-gray-400'>{new Date(b.checkOutDate).toLocaleDateString()}</td> */}
                                        <td className='py-3 px-3 text-gray-400'>{new Date(b.checkInDate).toLocaleDateString()}</td>
                                        <td className='py-3 px-3 text-gray-400'>{new Date(b.checkOutDate).toLocaleDateString()}</td>
                                        <td className='py-3 px-3 '>
                                            <span className='text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium'>
                                                {Math.round((new Date(b.checkOutDate) - new Date(b.checkInDate)) / (1000 * 60 * 60 * 24))} days
                                            </span>
                                        </td>
                                        <td className='py-3 px-3 font-medium text-gray-700'>{currency}{b.totalPrice}</td>
                                        <td className='py-3 px-3'>
                                            {/* <button
                                                onClick={() => handleTogglePaid(b._id, b.isPaid)}
                                                className={`text-xs px-2 py-1 rounded-full transition-colors ${b.isPaid ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-amber-100 text-amber-600 hover:bg-amber-200'}`}
                                            >
                                                {b.isPaid ? 'Paid' : 'Pending'}
                                            </button> */}
                                            <button
                                                onClick={() => b.status !== 'cancelled' && b.status !== 'cancel_requested' && handleTogglePaid(b._id, b.isPaid)}
                                                className={`text-xs px-2 py-1 rounded-full transition-colors ${b.status === 'cancelled' ? 'bg-red-100 text-red-500 cursor-default' :
                                                        b.status === 'cancel_requested' ? 'bg-orange-100 text-orange-500 cursor-default' :
                                                            b.isPaid ? 'bg-green-100 text-green-600 hover:bg-green-200' :
                                                                'bg-amber-100 text-amber-600 hover:bg-amber-200'
                                                    }`}
                                            >
                                                {b.status === 'cancelled' ? 'Cancelled' :
                                                    b.status === 'cancel_requested' ? 'Refund Pending' :
                                                        b.isPaid ? 'Paid' : 'Pending'}
                                            </button>
                                        </td>
                                        <td className='py-3 px-3 text-center'>
                                            <button
                                                onClick={() => handleDelete(b._id)}
                                                className='text-xs px-3 py-1 bg-red-50 text-red-500 hover:bg-red-100 rounded-full transition-colors'
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={9} className='py-12 text-center text-gray-400'>No bookings found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}

export default AdminBookings
