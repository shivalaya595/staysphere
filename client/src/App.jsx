import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home';
import Footer from './components/Footer';
import AllRooms from './pages/AllRooms';
import RoomDetails from './pages/RoomDetails';
import MyBookings from './MyBookings';
import HotelReg from './pages/HotelReg';
import Layout from './pages/hotelOwner/Layout';
import Dashboard from './pages/hotelOwner/Dashboard';
import ListRoom from './pages/hotelOwner/ListRoom';
import AddRoom from './pages/hotelOwner/AddRoom';
import { Toaster } from "react-hot-toast"
import { useAppContext } from './context/AppContext';
import Loader from './components/Loader';
import AdminLogin from './pages/AdminLogin';
import AdminLayout from './pages/Admin/Layout';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminUsers from './pages/Admin/Users';
import AdminHotels from './pages/Admin/Hotels';
import AdminBookings from './pages/Admin/Bookings';
import Hotels from './pages/Hotels'
import HotelRooms from './pages/HotelRooms'
import AdminWithdrawals from './pages/Admin/AdminWithdrawals'
import OwnerWithdrawals from './pages/hotelOwner/OwnerWithdrawals'
import AdminRefunds from './pages/Admin/AdminRefunds'
import SupportPage from './pages/SupportPage'
import AdminSupport from './pages/Admin/AdminSupport'

// inside admin routes:

const App = () => {
  const isOwnerPath = useLocation().pathname.includes("owner");
  const isAdminPath = useLocation().pathname.startsWith("/admin");
  const { showHotelReg } = useAppContext()
  return (
    <div>
      <Toaster />
      {!isOwnerPath && !isAdminPath && <Navbar />}
      {showHotelReg && <HotelReg />}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/rooms' element={<Hotels />} />
          <Route path='/hotels/:hotelId' element={<HotelRooms />} />
          <Route path='/my-bookings' element={<MyBookings />} />
          <Route path='/loader/:nextUrl' element={<Loader />} />
          <Route path='/rooms/:id' element={<RoomDetails />} />

          {/* <Route path='/owner' element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path='add-room' element={<AddRoom />} />
            <Route path='list-room' element={<ListRoom />} />
          </Route> */}

          <Route path='/owner' element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path='add-room' element={<AddRoom />} />
            <Route path='list-room' element={<ListRoom />} />
            <Route path='withdrawals' element={<OwnerWithdrawals />} />
          </Route>

          <Route path='/admin-login' element={<AdminLogin />} />
          {/* <Route path='/admin' element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path='users' element={<AdminUsers />} />
            <Route path='hotels' element={<AdminHotels />} />
            <Route path='bookings' element={<AdminBookings />} />
          </Route> */}
          <Route path='/admin' element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path='users' element={<AdminUsers />} />
            <Route path='hotels' element={<AdminHotels />} />
            <Route path='bookings' element={<AdminBookings />} />
            <Route path='withdrawals' element={<AdminWithdrawals />} />
            <Route path='refunds' element={<AdminRefunds />} />
            <Route path='support' element={<AdminSupport />} />
          </Route>
          <Route path='/support' element={<SupportPage />} />

        </Routes>
      </div>
      {!isOwnerPath && !isAdminPath && <Footer />} 
    </div>
  )
}

export default App

