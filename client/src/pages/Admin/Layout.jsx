import React, { useEffect } from 'react'
import AdminNavbar from '../../components/Admin/Navbar'
import AdminSidebar from '../../components/Admin/Sidebar'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

const AdminLayout = () => {
    const { user, navigate } = useAppContext()

    // Access control: you can add an isAdmin check similar to isOwner
    // For now, redirecting non-users away
    useEffect(() => {
        if (user === null) {
            navigate('/')
        }
    }, [user])

    return (
        <div className='flex flex-col h-screen bg-gray-50'>
            <AdminNavbar />
            <div className='flex flex-1 overflow-hidden'>
                <AdminSidebar />
                <div className='flex-1 overflow-y-auto p-6 md:p-10'>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default AdminLayout
