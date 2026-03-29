import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const StatCard = ({ title, value, icon, color }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4`}>
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className='text-sm text-gray-500'>{title}</p>
            <p className='text-2xl font-bold text-gray-800'>{value}</p>
        </div>
    </div>
)

// const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const AdminDashboard = () => {
    const { axios, getToken, currency } = useAppContext()
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [dateFilter, setDateFilter] = useState('all')

    // const fetchDashboard = async () => {
    //     try {
    //         const { data: res } = await axios.get('/api/admin/dashboard', {
    //             headers: { Authorization: `Bearer ${await getToken()}` }
    //         })
    //         if (res.success) {
    //             setData(res)
    //         } else {
    //             toast.error(res.message)
    //         }
    //     } catch (error) {
    //         toast.error(error.message)
    //     } finally {
    //         setLoading(false)
    //     }
    // }
    const fetchDashboard = async (period = 'all') => {
        setLoading(true)
        try {
            const { data: res } = await axios.get(`/api/admin/dashboard?period=${period}`, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (res.success) setData(res)
            else toast.error(res.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    // useEffect(() => { fetchDashboard() }, [])
    useEffect(() => { fetchDashboard(dateFilter) }, [dateFilter])

    if (loading) return <div className='flex items-center justify-center h-64 text-gray-400'>Loading dashboard...</div>
    if (!data) return null

    const { stats, recentBookings } = data
    const totalCommission = stats.totalCommission || 0
    const commissionRate = stats.commissionRate || 10
    // const maxRevenue = Math.max(...monthlyRevenue.map(m => m.revenue), 1)

    return (
        <div>
            {/* <div className='mb-8'>
                <h1 className='text-2xl font-bold text-gray-800'>Admin Dashboard</h1>
                <p className='text-gray-500 text-sm mt-1'>Platform-wide overview and analytics</p>
            </div> */}
            <div className='flex flex-wrap items-center justify-between gap-3 mb-8'>
                <div>
                    <h1 className='text-2xl font-bold text-gray-800'>Admin Dashboard</h1>
                    <p className='text-gray-500 text-sm mt-1'>Platform-wide overview and analytics</p>
                </div>
                <div className='flex items-center gap-2'>
                    {[{ key: 'all', label: 'All Time' }, { key: 'today', label: 'Today' }, { key: 'week', label: 'Last Week' }, { key: 'month', label: 'Last Month' }].map(d => (
                        <button
                            key={d.key}
                            onClick={() => setDateFilter(d.key)}
                            className={`text-xs px-3 py-1.5 rounded-full transition-colors ${dateFilter === d.key ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                        >
                            {d.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8'>
                <StatCard
                    title="Total Users"
                    value={stats.totalUsers}
                    color="bg-blue-100"
                    icon={<svg className='w-6 h-6 text-blue-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' /></svg>}
                />
                <StatCard
                    title="Total Hotels"
                    value={stats.totalHotels}
                    color="bg-green-100"
                    icon={<svg className='w-6 h-6 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' /></svg>}
                />
                <StatCard
                    title="Total Bookings"
                    value={stats.totalBookings}
                    color="bg-purple-100"
                    icon={<svg className='w-6 h-6 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' /></svg>}
                />
                {/* <StatCard
                    title="Total Revenue"
                    value={`${currency}${stats.totalRevenue.toLocaleString()}`}
                    color="bg-orange-100"
                    icon={<svg className='w-6 h-6 text-orange-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>}
                /> */}
                <StatCard
                    title={`Platform Commission (${stats.commissionRate || 10}%)`}
                    value={`${currency}${(stats.totalCommission || 0).toLocaleString()}`}
                    color="bg-indigo-100"
                    icon={<svg className='w-6 h-6 text-indigo-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z' /></svg>}
                />
            </div>

            {/* Platform Commission */}
            {/* <div className='bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-xl p-6 text-white shadow-md mb-8 max-w-sm'>
                <div className='flex items-center justify-between'>
                    <div>
                        <p className='text-indigo-200 text-sm'>Platform Commission ({commissionRate}%)</p>
                        <p className='text-3xl font-bold mt-1'>{currency}{totalCommission.toLocaleString()}</p>
                        <p className='text-indigo-200 text-xs mt-1'>Your earnings from all paid bookings</p>
                    </div>
                    <div className='bg-white/20 p-3 rounded-full'>
                        <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z' />
                        </svg>
                    </div>
                </div>
            </div> */}



            {/* Recent Bookings Table */}
            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
                <h2 className='text-base font-semibold text-gray-700 mb-4'>Recent Bookings</h2>
                <div className='overflow-x-auto'>
                    <table className='w-full text-sm text-left'>
                        <thead>
                            <tr className='border-b border-gray-100'>
                                <th className='py-2 px-3 text-gray-500 font-medium'>User</th>
                                <th className='py-2 px-3 text-gray-500 font-medium'>Hotel</th>
                                <th className='py-2 px-3 text-gray-500 font-medium'>Room</th>
                                <th className='py-2 px-3 text-gray-500 font-medium'>Amount</th>
                                <th className='py-2 px-3 text-gray-500 font-medium'>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentBookings.map((b) => (
                                <tr key={b._id} className='border-b border-gray-50 hover:bg-gray-50 transition-colors'>
                                    <td className='py-3 px-3'>
                                        <div className='flex items-center gap-2'>
                                            <img src={b.user?.image} alt="" className='w-7 h-7 rounded-full object-cover' />
                                            <span className='text-gray-700'>{b.user?.username}</span>
                                        </div>
                                    </td>
                                    <td className='py-3 px-3 text-gray-600'>{b.hotel?.name}</td>
                                    <td className='py-3 px-3 text-gray-600'>{b.room?.roomType}</td>
                                    <td className='py-3 px-3 text-gray-700 font-medium'>{currency}{b.totalPrice}</td>
                                    <td className='py-3 px-3'>
                                        {/* <span className={`px-2 py-1 rounded-full text-xs ${b.isPaid ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                                            {b.isPaid ? 'Paid' : 'Pending'}
                                        </span> */}
                                        <span className={`px-2 py-1 rounded-full text-xs ${b.status === 'cancelled' ? 'bg-red-100 text-red-500' :
                                            b.status === 'cancel_requested' ? 'bg-amber-100 text-amber-600' :
                                                b.isPaid ? 'bg-green-100 text-green-600' :
                                                    'bg-amber-100 text-amber-600'
                                            }`}>
                                            {b.status === 'cancelled' ? 'Cancelled' :
                                                b.status === 'cancel_requested' ? 'Refund Pending' :
                                                    b.isPaid ? 'Paid' : 'Pending'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
