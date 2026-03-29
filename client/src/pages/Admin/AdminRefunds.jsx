import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AdminRefunds = () => {
    const { axios, getToken, currency } = useAppContext()
    const [refunds, setRefunds] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('all')
    const [receipt, setReceipt] = useState(null)
    const [processing, setProcessing] = useState(null)

    const fetchRefunds = async () => {
        try {
            const { data } = await axios.get('/api/admin/refunds', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setRefunds(data.refunds)
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleApprove = async (id) => {
        setProcessing(id)
        try {
            const { data } = await axios.put(`/api/admin/refunds/${id}/approve`, {}, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success('Refund approved!')
                setReceipt(data.refund)
                fetchRefunds()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setProcessing(null)
        }
    }

    const handleReject = async (id) => {
        if (!window.confirm('Reject this refund request?')) return
        setProcessing(id)
        try {
            const { data } = await axios.put(`/api/admin/refunds/${id}/reject`, {}, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success('Refund rejected')
                fetchRefunds()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setProcessing(null)
        }
    }

    useEffect(() => { fetchRefunds() }, [])

    const filtered = refunds.filter(r => filter === 'all' ? true : r.status === filter)
    const pendingCount = refunds.filter(r => r.status === 'pending').length

    return (
        <div>
            <div className='mb-6'>
                <div className='flex items-center gap-3'>
                    <h1 className='text-2xl font-bold text-gray-800'>Refund Requests</h1>
                    {pendingCount > 0 && (
                        <span className='bg-red-100 text-red-600 text-xs px-2.5 py-1 rounded-full font-medium'>
                            {pendingCount} pending
                        </span>
                    )}
                </div>
                <p className='text-gray-500 text-sm mt-1'>Review and process booking cancellation refunds</p>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
                <div className='flex items-center justify-between mb-5'>
                    <div className='flex gap-2'>
                        {['all', 'pending', 'approved', 'rejected'].map(f => (
                            <button key={f} onClick={() => setFilter(f)}
                                className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${filter === f ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                                {f}
                            </button>
                        ))}
                    </div>
                    <span className='text-sm text-gray-400'>{filtered.length} requests</span>
                </div>

                {loading ? (
                    <div className='text-center py-12 text-gray-400'>Loading...</div>
                ) : filtered.length === 0 ? (
                    <div className='text-center py-12 text-gray-400'>No refund requests found</div>
                ) : (
                    <div className='space-y-3'>
                        {filtered.map(r => (
                            <div key={r._id} className={`border rounded-xl p-4 ${r.status === 'pending' ? 'border-red-100 bg-red-50/20' : r.status === 'approved' ? 'border-green-100' : 'border-gray-100'}`}>
                                <div className='flex flex-wrap items-start justify-between gap-3'>
                                    <div>
                                        <div className='flex items-center gap-2 mb-1'>
                                            <p className='font-semibold text-gray-800'>{r.userName}</p>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.status === 'approved' ? 'bg-green-100 text-green-600' : r.status === 'rejected' ? 'bg-gray-100 text-gray-500' : 'bg-red-100 text-red-600'}`}>
                                                {r.status === 'approved' ? '✓ Approved' : r.status === 'rejected' ? '✗ Rejected' : '⏳ Pending'}
                                            </span>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.refundPercent === 100 ? 'bg-emerald-100 text-emerald-600' : r.refundPercent === 50 ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-500'}`}>
                                                {r.refundPercent}% refund
                                            </span>
                                        </div>
                                        <p className='text-sm text-gray-500'>{r.reason}</p>
                                        <p className='text-xs text-gray-400 mt-1'>
                                            Requested: {new Date(r.createdAt).toLocaleString()}
                                        </p>
                                        {r.status === 'approved' && (
                                            <p className='text-xs text-green-600 font-mono mt-0.5'>
                                                {r.refundId} • {new Date(r.processedAt).toLocaleString()}
                                            </p>
                                        )}
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <div className='text-right'>
                                            <p className='text-xs text-gray-400'>Paid</p>
                                            <p className='text-sm text-gray-500 line-through'>{currency}{r.totalPrice}</p>
                                            <p className='text-xl font-bold text-indigo-600'>{currency}{r.refundAmount}</p>
                                        </div>
                                        {r.status === 'pending' && (
                                            <div className='flex flex-col gap-2'>
                                                <button
                                                    onClick={() => handleApprove(r._id)}
                                                    disabled={processing === r._id}
                                                    className='px-4 py-1.5 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50'
                                                >
                                                    {processing === r._id ? '...' : 'Approve'}
                                                </button>
                                                <button
                                                    onClick={() => handleReject(r._id)}
                                                    disabled={processing === r._id}
                                                    className='px-4 py-1.5 bg-gray-100 text-gray-600 text-xs rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50'
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Receipt Modal */}
            {receipt && (
                <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4'>
                    <div className='bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl'>
                        <div className='text-center mb-6'>
                            <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                                <svg className='w-8 h-8 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                                </svg>
                            </div>
                            <h2 className='text-xl font-bold text-gray-800'>Refund Approved!</h2>
                            <p className='text-sm text-gray-500 mt-1'>Refund has been processed successfully</p>
                        </div>
                        <div className='bg-green-50 border border-green-100 rounded-xl p-4 space-y-3 mb-5 text-sm'>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>User</span>
                                <span className='font-medium'>{receipt.userName}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Refund Amount</span>
                                <span className='text-xl font-bold text-green-600'>{currency}{receipt.refundAmount}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Refund ID</span>
                                <span className='font-mono font-bold text-indigo-600 text-xs'>{receipt.refundId}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Date & Time</span>
                                <span>{new Date(receipt.processedAt).toLocaleString()}</span>
                            </div>
                        </div>
                        <button onClick={() => setReceipt(null)}
                            className='w-full bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors'>
                            Done
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdminRefunds
