import React from 'react'
import { assets } from '../../assets/assets'
import { UserButton } from '@clerk/clerk-react'
import { useAppContext } from '../../context/AppContext'

const AdminNavbar = () => {
    const { navigate } = useAppContext()
    return (
        <div className='flex items-center justify-between px-6 md:px-10 py-3 bg-white border-b border-gray-200 shadow-sm'>
            <div className='flex items-center gap-3 cursor-pointer' onClick={() => navigate('/admin')}>
                <img src={assets.logo} alt="logo" className='h-8 invert opacity-80' />
                <span className='text-sm font-semibold text-gray-600 bg-red-100 text-red-600 px-2 py-0.5 rounded-full'>Admin</span>
            </div>
            <div className='flex items-center gap-4'>
                <span className='text-sm text-gray-500 hidden md:block'>Super Admin Panel</span>
                <UserButton />
            </div>
        </div>
    )
}

export default AdminNavbar
