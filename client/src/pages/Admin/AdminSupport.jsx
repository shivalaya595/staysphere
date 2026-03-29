import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const statusConfig = {
    open: { label: 'Open', className: 'bg-red-100 text-red-600' },
    replied: { label: 'Replied', className: 'bg-blue-100 text-blue-600' },
    closed: { label: 'Closed', className: 'bg-gray-100 text-gray-500' },
}

const AdminSupport = () => {
    const { axios, getToken } = useAppContext()
    const [tickets, setTickets] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeTicket, setActiveTicket] = useState(null)
    const [replyText, setReplyText] = useState('')
    const [replying, setReplying] = useState(false)
    const [filter, setFilter] = useState('all')

    const fetchTickets = async () => {
        try {
            const { data } = await axios.get('/api/admin/support', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setTickets(data.tickets)
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleReply = async () => {
        if (!replyText.trim()) return
        setReplying(true)
        try {
            const { data } = await axios.post(`/api/admin/support/${activeTicket._id}/reply`, { message: replyText }, {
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

    useEffect(() => { fetchTickets() }, [])

    const filtered = tickets.filter(t => filter === 'all' ? true : t.status === filter)
    const openCount = tickets.filter(t => t.status === 'open').length

    return (
        <div>
            <div className='mb-6'>
                <div className='flex items-center gap-3'>
                    <h1 className='text-2xl font-bold text-gray-800'>Customer Support</h1>
                    {openCount > 0 && (
                        <span className='bg-red-100 text-red-600 text-xs px-2.5 py-1 rounded-full font-medium'>
                            {openCount} open
                        </span>
                    )}
                </div>
                <p className='text-gray-500 text-sm mt-1'>Manage and respond to customer support tickets</p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                {/* Ticket List */}
                <div className='lg:col-span-1'>
                    <div className='bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden'>
                        <div className='px-4 py-3 border-b border-gray-100 flex gap-2 flex-wrap'>
                            {['all', 'open', 'replied', 'closed'].map(f => (
                                <button key={f} onClick={() => setFilter(f)}
                                    className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${filter === f ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                                    {f}
                                </button>
                            ))}
                        </div>

                        {loading ? (
                            <div className='text-center py-8 text-gray-400 text-sm'>Loading...</div>
                        ) : filtered.length === 0 ? (
                            <div className='text-center py-8 text-gray-400 text-sm'>No tickets found</div>
                        ) : (
                            <div className='divide-y divide-gray-50 max-h-[520px] overflow-y-auto'>
                                {filtered.map(t => (
                                    <div key={t._id}
                                        onClick={() => setActiveTicket(t)}
                                        className={`px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${activeTicket?._id === t._id ? 'bg-indigo-50 border-l-4 border-indigo-500' : ''}`}>
                                        <div className='flex items-center justify-between mb-1'>
                                            <p className='text-xs font-semibold text-gray-700'>{t.userName}</p>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusConfig[t.status].className}`}>
                                                {statusConfig[t.status].label}
                                            </span>
                                        </div>
                                        <p className='text-sm text-gray-700 truncate'>{t.subject}</p>
                                        <div className='flex items-center justify-between mt-0.5'>
                                            <p className='text-xs text-gray-400'>{t.category}</p>
                                            <p className='text-xs text-gray-400'>{new Date(t.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Chat Window */}
                <div className='lg:col-span-2'>
                    {!activeTicket ? (
                        <div className='bg-white border border-gray-100 rounded-xl shadow-sm h-96 flex items-center justify-center'>
                            <div className='text-center text-gray-400'>
                                <svg className='w-12 h-12 mx-auto mb-3 text-gray-200' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' />
                                </svg>
                                <p className='text-sm'>Select a ticket to respond</p>
                            </div>
                        </div>
                    ) : (
                        <div className='bg-white border border-gray-100 rounded-xl shadow-sm flex flex-col h-[560px]'>
                            {/* Header */}
                            <div className='px-5 py-4 border-b border-gray-100'>
                                <div className='flex items-start justify-between'>
                                    <div>
                                        <div className='flex items-center gap-2'>
                                            <p className='font-semibold text-gray-800'>{activeTicket.subject}</p>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusConfig[activeTicket.status].className}`}>
                                                {statusConfig[activeTicket.status].label}
                                            </span>
                                        </div>
                                        <p className='text-xs text-gray-400 mt-0.5'>
                                            {activeTicket.ticketId} • {activeTicket.category} • {activeTicket.userName} ({activeTicket.userEmail})
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Messages */}
                            <div className='flex-1 overflow-y-auto px-5 py-4 space-y-3'>
                                {activeTicket.messages.map((msg, i) => (
                                    <div key={i} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-xs lg:max-w-sm px-4 py-2.5 rounded-2xl text-sm ${msg.sender === 'admin'
                                            ? 'bg-indigo-600 text-white rounded-br-sm'
                                            : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                                            <p>{msg.message}</p>
                                            <p className={`text-xs mt-1 ${msg.sender === 'admin' ? 'text-indigo-200' : 'text-gray-400'}`}>
                                                {msg.sender === 'admin' ? '🛡 You (Admin)' : `👤 ${activeTicket.userName}`} • {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
                                        placeholder='Type your reply to the customer...'
                                        className='flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-indigo-400'
                                    />
                                    <button onClick={handleReply} disabled={replying || !replyText.trim()}
                                        className='bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors'>
                                        {replying ? '...' : 'Reply'}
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
    )
}

export default AdminSupport
