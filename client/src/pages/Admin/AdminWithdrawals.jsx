import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AdminWithdrawals = () => {
    const { axios, getToken, currency } = useAppContext()
    const [withdrawals, setWithdrawals] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('all')
    const [modal, setModal] = useState(null)       // confirmation modal
    const [releasing, setReleasing] = useState(false)
    const [receipt, setReceipt] = useState(null)   // receipt modal after release

    const fetchWithdrawals = async () => {
        try {
            const { data } = await axios.get('/api/admin/withdrawals', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setWithdrawals(data.withdrawals)
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleRelease = async () => {
        setReleasing(true)
        try {
            const { data } = await axios.put(`/api/admin/withdrawals/${modal._id}/release`, {}, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success('Payment released!')
                setModal(null)
                setReceipt(data.withdrawal)
                fetchWithdrawals()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setReleasing(false)
        }
    }

    useEffect(() => { fetchWithdrawals() }, [])

    const filtered = withdrawals.filter(w =>
        filter === 'all' ? true : w.status === filter
    )

    const pendingCount = withdrawals.filter(w => w.status === 'pending').length

    return (
        <div>
            <div className='mb-6'>
                <div className='flex items-center gap-3'>
                    <h1 className='text-2xl font-bold text-gray-800'>Withdrawal Requests</h1>
                    {pendingCount > 0 && (
                        <span className='bg-amber-100 text-amber-600 text-xs px-2.5 py-1 rounded-full font-medium'>
                            {pendingCount} pending
                        </span>
                    )}
                </div>
                <p className='text-gray-500 text-sm mt-1'>Review and release owner payout requests</p>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
                <div className='flex items-center justify-between mb-5'>
                    <div className='flex gap-2'>
                        {['all', 'pending', 'completed'].map(f => (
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
                    <div className='text-center py-12 text-gray-400'>No withdrawal requests found</div>
                ) : (
                    <div className='space-y-3'>
                        {filtered.map(w => (
                            <div key={w._id} className={`border rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 ${w.status === 'pending' ? 'border-amber-100 bg-amber-50/30' : 'border-gray-100'}`}>
                                <div>
                                    <div className='flex items-center gap-2 mb-1'>
                                        <p className='font-semibold text-gray-800'>{w.ownerName}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${w.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                                            {w.status === 'completed' ? '✓ Completed' : '⏳ Pending'}
                                        </span>
                                    </div>
                                    <p className='text-sm text-gray-600'>
                                        {w.paymentMethod === 'upi'
                                            ? <span> UPI — <span className='font-mono'>{w.upiId}</span></span>
                                            : <span> Bank — {w.bankName} • A/C: <span className='font-mono'>{w.accountNumber}</span></span>
                                        }
                                    </p>
                                    <p className='text-xs text-gray-400 mt-1'>
                                        Requested: {new Date(w.createdAt).toLocaleString()}
                                    </p>
                                    {w.status === 'completed' && (
                                        <p className='text-xs text-green-600 mt-0.5 font-mono'>
                                            {w.transactionId} • {new Date(w.paidAt).toLocaleString()}
                                        </p>
                                    )}
                                </div>
                                <div className='flex items-center gap-3'>
                                    <p className='text-2xl font-bold text-gray-800'>{currency}{w.amount.toLocaleString()}</p>
                                    {w.status === 'pending' && (
                                        <button
                                            onClick={() => setModal(w)}
                                            className='px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm'
                                        >
                                            Release Payment
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── Confirmation Modal ── */}
            {modal && (
                <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4'>
                    <div className='bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl'>
                        <h2 className='text-lg font-bold text-gray-800 mb-1'>Confirm Payment Release</h2>
                        <p className='text-sm text-gray-500 mb-5'>Review the details carefully before releasing</p>

                        <div className='bg-gray-50 rounded-xl p-4 space-y-3 mb-5 text-sm'>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Owner</span>
                                <span className='font-medium text-gray-800'>{modal.ownerName}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Amount</span>
                                <span className='text-lg font-bold text-indigo-600'>{currency}{modal.amount.toLocaleString()}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Method</span>
                                <span className='font-medium uppercase'>{modal.paymentMethod}</span>
                            </div>
                            {modal.paymentMethod === 'upi' ? (
                                <div className='flex justify-between'>
                                    <span className='text-gray-500'>UPI ID</span>
                                    <span className='font-mono font-medium'>{modal.upiId}</span>
                                </div>
                            ) : (
                                <>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-500'>Bank</span>
                                        <span className='font-medium'>{modal.bankName}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-500'>Account No.</span>
                                        <span className='font-mono font-medium'>{modal.accountNumber}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-500'>IFSC</span>
                                        <span className='font-mono font-medium'>{modal.ifscCode}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-500'>Account Holder</span>
                                        <span className='font-medium'>{modal.accountHolder}</span>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className='flex gap-3'>
                            <button onClick={() => setModal(null)}
                                className='flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-lg text-sm hover:bg-gray-50 transition-colors'>
                                Cancel
                            </button>
                            <button onClick={handleRelease} disabled={releasing}
                                className='flex-1 bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50'>
                                {releasing ? 'Processing...' : 'Confirm & Release'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Receipt Modal ── */}
            {receipt && (
                <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4'>
                    <div className='bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl'>
                        <div className='text-center mb-6'>
                            <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                                <svg className='w-8 h-8 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                                </svg>
                            </div>
                            <h2 className='text-xl font-bold text-gray-800'>Payment Released!</h2>
                            <p className='text-sm text-gray-500 mt-1'>Transaction processed successfully</p>
                        </div>

                        <div className='bg-green-50 border border-green-100 rounded-xl p-4 space-y-3 mb-5 text-sm'>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Owner</span>
                                <span className='font-medium'>{receipt.ownerName}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Amount Paid</span>
                                <span className='text-xl font-bold text-green-600'>{currency}{receipt.amount.toLocaleString()}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Transaction ID</span>
                                <span className='font-mono font-bold text-indigo-600 text-xs'>{receipt.transactionId}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Method</span>
                                <span className='font-medium uppercase'>{receipt.paymentMethod}</span>
                            </div>
                            {receipt.paymentMethod === 'upi'
                                ? <div className='flex justify-between'><span className='text-gray-500'>UPI ID</span><span className='font-mono'>{receipt.upiId}</span></div>
                                : <div className='flex justify-between'><span className='text-gray-500'>Account</span><span className='font-mono'>{receipt.accountNumber}</span></div>
                            }
                            <div className='flex justify-between'>
                                <span className='text-gray-500'>Date & Time</span>
                                <span className='text-gray-700'>{new Date(receipt.paidAt).toLocaleString()}</span>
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

export default AdminWithdrawals
