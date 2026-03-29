import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const CATEGORIES = ['Payment Issue', 'Booking Problem', 'Refund Query', 'Hotel Complaint', 'Other']

const statusConfig = {
    open: { label: 'Open', className: 'bg-red-100 text-red-600' },
    replied: { label: 'Replied', className: 'bg-blue-100 text-blue-600' },
    closed: { label: 'Closed', className: 'bg-gray-100 text-gray-500' },
}

const SupportPage = () => {
    const { axios, getToken, user } = useAppContext()
    const [tickets, setTickets] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeTicket, setActiveTicket] = useState(null)
    const [replyText, setReplyText] = useState('')
    const [replying, setReplying] = useState(false)
    const [showForm, setShowForm] = useState(false)
    const [submitting, setSubmitting] = useState(false)

    // New ticket form
    const [subject, setSubject] = useState('')
    const [category, setCategory] = useState('')
    const [message, setMessage] = useState('')

    const fetchTickets = async () => {
        try {
            const { data } = await axios.get('/api/support/user', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setTickets(data.tickets)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmitTicket = async (e) => {
        e.preventDefault()
        setSubmitting(true)
        try {
            const { data } = await axios.post('/api/support/create', { subject, category, message }, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success('Ticket submitted successfully!')
                setShowForm(false)
                setSubject(''); setCategory(''); setMessage('')
                fetchTickets()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setSubmitting(false)
        }
    }

    const handleReply = async () => {
        if (!replyText.trim()) return
        setReplying(true)
        try {
            const { data } = await axios.post(`/api/support/${activeTicket._id}/reply-user`, { message: replyText }, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                setReplyText('')
                setActiveTicket(data.ticket)
                fetchTickets()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setReplying(false)
        }
    }

    const handleClose = async () => {
        if (!window.confirm('Close this ticket?')) return
        try {
            const { data } = await axios.post(`/api/support/${activeTicket._id}/close`, {}, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success('Ticket closed')
                setActiveTicket(data.ticket)
                fetchTickets()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => { if (user) fetchTickets() }, [user])

    return (
        <div className='py-28 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32 min-h-screen'>
            <div className='max-w-5xl mx-auto'>
                <div className='flex items-center justify-between mb-8'>
                    <div>
                        <h1 className='text-3xl font-playfair text-gray-800'>Customer Support</h1>
                        <p className='text-gray-500 text-sm mt-1'>Submit a ticket and we'll get back to you</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className='bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dull transition-all'
                    >
                        + New Ticket
                    </button>
                </div>

                {/* New Ticket Form */}
                {showForm && (
                    <div className='bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-6'>
                        <h2 className='font-semibold text-gray-800 mb-4'>Submit New Ticket</h2>
                        <form onSubmit={handleSubmitTicket} className='space-y-4'>
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                <div>
                                    <label className='text-xs text-gray-500 font-medium'>Subject</label>
                                    <input value={subject} onChange={e => setSubject(e.target.value)}
                                        placeholder='Brief description of your issue'
                                        className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400'
                                        required />
                                </div>
                                <div>
                                    <label className='text-xs text-gray-500 font-medium'>Category</label>
                                    <select value={category} onChange={e => setCategory(e.target.value)}
                                        className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400'
                                        required>
                                        <option value=''>Select category</option>
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className='text-xs text-gray-500 font-medium'>Message</label>
                                <textarea value={message} onChange={e => setMessage(e.target.value)}
                                    placeholder='Describe your issue in detail...'
                                    rows={4}
                                    className='border border-gray-200 rounded-lg w-full px-3 py-2.5 mt-1 text-sm outline-indigo-400 resize-none'
                                    required />
                            </div>
                            <div className='flex gap-3'>
                                <button type='submit' disabled={submitting}
                                    className='bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dull disabled:opacity-50 transition-all'>
                                    {submitting ? 'Submitting...' : 'Submit Ticket'}
                                </button>
                                <button type='button' onClick={() => setShowForm(false)}
                                    className='border border-gray-200 text-gray-600 px-6 py-2.5 rounded-lg text-sm hover:bg-gray-50'>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    {/* Ticket List */}
                    <div className='lg:col-span-1'>
                        <div className='bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden'>
                            <div className='px-4 py-3 border-b border-gray-100'>
                                <h3 className='font-semibold text-gray-700 text-sm'>Your Tickets</h3>
                            </div>
                            {loading ? (
                                <div className='text-center py-8 text-gray-400 text-sm'>Loading...</div>
                            ) : tickets.length === 0 ? (
                                <div className='text-center py-8 text-gray-400 text-sm'>No tickets yet</div>
                            ) : (
                                <div className='divide-y divide-gray-50'>
                                    {tickets.map(t => (
                                        <div key={t._id}
                                            onClick={() => setActiveTicket(t)}
                                            className={`px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${activeTicket?._id === t._id ? 'bg-indigo-50 border-l-4 border-indigo-500' : ''}`}>
                                            <div className='flex items-center justify-between mb-1'>
                                                <p className='text-xs font-mono text-gray-400'>{t.ticketId}</p>
                                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusConfig[t.status].className}`}>
                                                    {statusConfig[t.status].label}
                                                </span>
                                            </div>
                                            <p className='text-sm font-medium text-gray-800 truncate'>{t.subject}</p>
                                            <p className='text-xs text-gray-400 mt-0.5'>{t.category}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Chat Window */}
                    <div className='lg:col-span-2'>
                        {!activeTicket ? (
                            <div className='bg-white border border-gray-100 rounded-2xl shadow-sm h-96 flex items-center justify-center'>
                                <div className='text-center text-gray-400'>
                                    <svg className='w-12 h-12 mx-auto mb-3 text-gray-200' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' />
                                    </svg>
                                    <p className='text-sm'>Select a ticket to view conversation</p>
                                </div>
                            </div>
                        ) : (
                            <div className='bg-white border border-gray-100 rounded-2xl shadow-sm flex flex-col h-[520px]'>
                                {/* Header */}
                                <div className='px-5 py-4 border-b border-gray-100 flex items-start justify-between'>
                                    <div>
                                        <div className='flex items-center gap-2'>
                                            <p className='font-semibold text-gray-800'>{activeTicket.subject}</p>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusConfig[activeTicket.status].className}`}>
                                                {statusConfig[activeTicket.status].label}
                                            </span>
                                        </div>
                                        <p className='text-xs text-gray-400 mt-0.5'>{activeTicket.ticketId} • {activeTicket.category}</p>
                                    </div>
                                    {activeTicket.status !== 'closed' && (
                                        <button onClick={handleClose}
                                            className='text-xs border border-gray-200 text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors'>
                                            Close Ticket
                                        </button>
                                    )}
                                </div>

                                {/* Messages */}
                                <div className='flex-1 overflow-y-auto px-5 py-4 space-y-3'>
                                    {activeTicket.messages.map((msg, i) => (
                                        <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`max-w-xs lg:max-w-sm px-4 py-2.5 rounded-2xl text-sm ${msg.sender === 'user'
                                                ? 'bg-indigo-600 text-white rounded-br-sm'
                                                : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                                                <p>{msg.message}</p>
                                                <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-indigo-200' : 'text-gray-400'}`}>
                                                    {msg.sender === 'admin' ? '🛡 Support Team' : 'You'} • {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Reply Box */}
                                {activeTicket.status !== 'closed' ? (
                                    <div className='px-5 py-4 border-t border-gray-100 flex gap-3'>
                                        <input
                                            value={replyText}
                                            onChange={e => setReplyText(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && handleReply()}
                                            placeholder='Type your reply...'
                                            className='flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-indigo-400'
                                        />
                                        <button onClick={handleReply} disabled={replying || !replyText.trim()}
                                            className='bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors'>
                                            {replying ? '...' : 'Send'}
                                        </button>
                                    </div>
                                ) : (
                                    <div className='px-5 py-4 border-t border-gray-100 text-center text-sm text-gray-400'>
                                        This ticket is closed
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SupportPage
