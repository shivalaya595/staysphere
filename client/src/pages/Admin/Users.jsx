import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AdminUsers = () => {
    const { axios, getToken, currency } = useAppContext()
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')

    const fetchUsers = async () => {
        try {
            const { data } = await axios.get('/api/admin/users', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) setUsers(data.users)
            else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return
        try {
            const { data } = await axios.delete(`/api/admin/users/${id}`, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success(data.message)
                fetchUsers()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    const handleRoleChange = async (id, role) => {
        try {
            const { data } = await axios.put(`/api/admin/users/${id}/role`, { role }, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })
            if (data.success) {
                toast.success('Role updated')
                fetchUsers()
            } else toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => { fetchUsers() }, [])

    const filtered = users.filter(u =>
        u.username?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    )

    const roleBadge = (role) => {
        const map = {
            admin: 'bg-red-100 text-red-600',
            hotelOwner: 'bg-blue-100 text-blue-600',
            user: 'bg-gray-100 text-gray-600',
        }
        return map[role] || 'bg-gray-100 text-gray-600'
    }

    return (
        <div>
            <div className='mb-6'>
                <h1 className='text-2xl font-bold text-gray-800'>Manage Users</h1>
                <p className='text-gray-500 text-sm mt-1'>View, update roles, or remove users from the platform</p>
            </div>

            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
                <div className='flex items-center justify-between mb-4'>
                    <input
                        type='text'
                        placeholder='Search by name or email...'
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className='border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-indigo-400 w-64'
                    />
                    <span className='text-sm text-gray-400'>{filtered.length} users</span>
                </div>

                {loading ? (
                    <div className='text-center py-12 text-gray-400'>Loading users...</div>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='w-full text-sm text-left'>
                            <thead>
                                <tr className='border-b border-gray-100'>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>User</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Email</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Role</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium'>Joined</th>
                                    <th className='py-3 px-3 text-gray-500 font-medium text-center'>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((user) => (
                                    <tr key={user._id} className='border-b border-gray-50 hover:bg-gray-50 transition-colors'>
                                        <td className='py-3 px-3'>
                                            <div className='flex items-center gap-3'>
                                                <img src={user.image} alt='' className='w-8 h-8 rounded-full object-cover' />
                                                <span className='text-gray-700 font-medium'>{user.username}</span>
                                            </div>
                                        </td>
                                        <td className='py-3 px-3 text-gray-500'>{user.email}</td>
                                        <td className='py-3 px-3'>
                                            <select
                                                value={user.role}
                                                onChange={e => handleRoleChange(user._id, e.target.value)}
                                                className={`text-xs px-2 py-1 rounded-full border-0 cursor-pointer font-medium ${roleBadge(user.role)}`}
                                            >
                                                <option value='user'>User</option>
                                                <option value='hotelOwner'>Hotel Owner</option>
                                                <option value='admin'>Admin</option>
                                            </select>
                                        </td>
                                        <td className='py-3 px-3 text-gray-400'>{new Date(user.createdAt).toLocaleDateString()}</td>
                                        <td className='py-3 px-3 text-center'>
                                            <button
                                                onClick={() => handleDelete(user._id)}
                                                className='text-xs px-3 py-1 bg-red-50 text-red-500 hover:bg-red-100 rounded-full transition-colors'
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className='py-12 text-center text-gray-400'>No users found</td>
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

export default AdminUsers
