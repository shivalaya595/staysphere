import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const OwnerWithdrawals = () => {
    const { axios, getToken, currency } = useAppContext()
    const [withdrawals, setWithdrawals] = useState([])
    const [availableBalance, setAvailableBalance] = useState(0)
    const [ownerEarnings, setOwnerEarnings] = useState(0)
    const [totalWithdrawn, setTotalWithdrawn] = useState(0)
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)

    // Form state
    const [amount, setAmount] = useState('')
    const [paymentMethod, setPaymentMethod] = useState('bank')
    const [bankName, setBankName] = useState('')
    const [accountHolder, setAccountHolder] = useState('')
    const [accountNumber, setAccountNumber] = useState('')
    const [ifscCode, setIfscCode] = useState('')
    const [upiId, setUpiId] = useState('')
 
    const fetchWithdrawals = async () => {
        try {
            const { data } = await axios.get('/api/withdrawals/owner', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                setWithdrawals(data.withdrawals)
                setAvailableBalance(data.availableBalance)
                setOwnerEarnings(data.ownerEarnings)
                setTotalWithdrawn(data.totalWithdrawn)
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const amt = parseFloat(amount)
        if (!amt || amt < 1000) return toast.error('Minimum withdrawal amount is ₹1000')
        if (amt > availableBalance) return toast.error(`Maximum available: ${currency}${availableBalance.toFixed(2)}`)

        setSubmitting(true)
        try {
            const payload = { amount: amt, paymentMethod }
            if (paymentMethod === 'bank') {
                Object.assign(payload, { bankName, accountHolder, accountNumber, ifscCode })
            } else {
                payload.upiId = upiId
            }

            const { data } = await axios.post('/api/withdrawals/request', payload, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })

            if (data.success) {
                toast.success('Withdrawal request submitted!')
                setAmount('')
                setBankName(''); setAccountHolder(''); setAccountNumber(''); setIfscCode(''); setUpiId('')
                fetchWithdrawals()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setSubmitting(false)
        }
    }

    useEffect(() => { fetchWithdrawals() }, [])

    const hasPending = withdrawals.some(w => w.status === 'pending')

    return (
        <div>
            <h2 className='text-xl font-semibold text-gray-800 mb-1'>Withdrawals</h2>
            <p className='text-gray-500 text-sm mb-6'>Request a payout to your bank account or UPI</p>

            {/* Balance Cards */}
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8'>
                <div className='bg-emerald-50 border border-emerald-100 rounded-xl p-4'>
                    <p className='text-xs text-emerald-600 font-medium mb-1'>Total Earnings</p>
                    <p className='text-2xl font-bold text-emerald-700'>{currency}{ownerEarnings.toFixed(2)}</p>
                    <p className='text-xs text-emerald-500 mt-0.5'>After 10% platform fee</p>
                </div>
                <div className='bg-blue-50 border border-blue-100 rounded-xl p-4'>
                    <p className='text-xs text-blue-600 font-medium mb-1'>Total Withdrawn</p>
                    <p className='text-2xl font-bold text-blue-700'>{currency}{totalWithdrawn.toFixed(2)}</p>
                    <p className='text-xs text-blue-500 mt-0.5'>Completed payouts</p>
                </div>
                <div className='bg-indigo-50 border border-indigo-100 rounded-xl p-4'>
                    <p className='text-xs text-indigo-600 font-medium mb-1'>Available Balance</p>
                    <p className='text-2xl font-bold text-indigo-700'>{currency}{availableBalance.toFixed(2)}</p>
                    <p className='text-xs text-indigo-500 mt-0.5'>Ready to withdraw</p>
                </div>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>

                {/* ── Withdrawal Form ── */}
                <div className='bg-white border border-gray-100 rounded-xl shadow-sm p-6'>
                    <h3 className='font-semibold text-gray-700 mb-4'>New Withdrawal Request</h3>

                    {hasPending && (
                        <div className='bg-amber-50 border border-amber-100 rounded-lg px-4 py-3 mb-4 text-sm text-amber-700'>
                            ⏳ You have a pending withdrawal request. Wait for it to be processed before submitting another.
                        </div>
                    )}

                    {availableBalance < 1000 && !hasPending && (
                        <div className='bg-red-50 border border-red-100 rounded-lg px-4 py-3 mb-4 text-sm text-red-600'>
                            Minimum withdrawal is ₹1000. Your available balance is {currency}{availableBalance.toFixed(2)}.
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className='space-y-4'>
                        {/* Amount */}
                        <div>
                            <label className='text-xs text-gray-500 font-medium'>Amount (Min: ₹1000)</label>
                            <input
                                type='number'
                                placeholder={`Max: ${currency}${availableBalance.toFixed(2)}`}
                                value={amount}
                                onChange={e => setAmount(e.target.value)}
                                min={1000}
                                max={availableBalance}
                                className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400'
                                disabled={hasPending || availableBalance < 1000}
                                required
                            />
                        </div>

                        {/* Payment Method Toggle */}
                        <div>
                            <label className='text-xs text-gray-500 font-medium'>Payment Method</label>
                            <div className='flex gap-3 mt-2'>
                                <button type='button'
                                    onClick={() => setPaymentMethod('bank')}
                                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${paymentMethod === 'bank' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-200 text-gray-600 hover:border-indigo-300'}`}>
                                    🏦 Bank Transfer
                                </button>
                                <button type='button'
                                    onClick={() => setPaymentMethod('upi')}
                                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${paymentMethod === 'upi' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-200 text-gray-600 hover:border-indigo-300'}`}>
                                    📱 UPI
                                </button>
                            </div>
                        </div>

                        {/* Bank Fields */}
                        {paymentMethod === 'bank' && (
                            <div className='space-y-3'>
                                <div>
                                    <label className='text-xs text-gray-500'>Bank Name</label>
                                    <input value={bankName} onChange={e => setBankName(e.target.value)} placeholder='e.g. State Bank of India'
                                        className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400' required />
                                </div>
                                <div>
                                    <label className='text-xs text-gray-500'>Account Holder Name</label>
                                    <input value={accountHolder} onChange={e => setAccountHolder(e.target.value)} placeholder='As per bank records'
                                        className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400' required />
                                </div>
                                <div>
                                    <label className='text-xs text-gray-500'>Account Number</label>
                                    <input value={accountNumber} onChange={e => setAccountNumber(e.target.value)} placeholder='Enter account number'
                                        className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400 font-mono' required />
                                </div>
                                <div>
                                    <label className='text-xs text-gray-500'>IFSC Code</label>
                                    <input value={ifscCode} onChange={e => setIfscCode(e.target.value.toUpperCase())} placeholder='e.g. SBIN0001234'
                                        className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400 font-mono uppercase' required />
                                </div>
                            </div>
                        )}

                        {/* UPI Field */}
                        {paymentMethod === 'upi' && (
                            <div>
                                <label className='text-xs text-gray-500'>UPI ID</label>
                                <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder='e.g. yourname@paytm'
                                    className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400 font-mono' required />
                            </div>
                        )}

                        <button type='submit' disabled={submitting || hasPending || availableBalance < 1000}
                            className='w-full bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'>
                            {submitting ? 'Submitting...' : 'Submit Withdrawal Request'}
                        </button>
                    </form>
                </div>

                {/* ── History ── */}
                <div className='bg-white border border-gray-100 rounded-xl shadow-sm p-6'>
                    <h3 className='font-semibold text-gray-700 mb-4'>Withdrawal History</h3>

                    {loading ? (
                        <p className='text-gray-400 text-sm text-center py-8'>Loading...</p>
                    ) : withdrawals.length === 0 ? (
                        <p className='text-gray-400 text-sm text-center py-8'>No withdrawal requests yet</p>
                    ) : (
                        <div className='space-y-3 max-h-96 overflow-y-auto pr-1'>
                            {withdrawals.map(w => (
                                <div key={w._id} className={`border rounded-xl p-4 ${w.status === 'completed' ? 'border-green-100 bg-green-50/40' : 'border-amber-100 bg-amber-50/30'}`}>
                                    <div className='flex items-center justify-between mb-2'>
                                        <span className='font-bold text-gray-800 text-lg'>{currency}{w.amount.toLocaleString()}</span>
                                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${w.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                                            {w.status === 'completed' ? '✓ Paid' : '⏳ Pending'}
                                        </span>
                                    </div>
                                    <p className='text-xs text-gray-500'>
                                        {w.paymentMethod === 'upi'
                                            ? `📱 UPI — ${w.upiId}`
                                            : `🏦 ${w.bankName} — ${w.accountNumber}`
                                        }
                                    </p>
                                    <p className='text-xs text-gray-400 mt-1'>{new Date(w.createdAt).toLocaleString()}</p>
                                    {w.status === 'completed' && (
                                        <div className='mt-2 pt-2 border-t border-green-100'>
                                            <p className='text-xs text-green-600 font-mono font-medium'>{w.transactionId}</p>
                                            <p className='text-xs text-green-500'>Paid on {new Date(w.paidAt).toLocaleString()}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default OwnerWithdrawals
