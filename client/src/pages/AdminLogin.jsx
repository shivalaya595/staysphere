import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const AdminLogin = () => {
    const { axios, getToken, navigate, user } = useAppContext()
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!user) {
            toast.error('You must be signed in first')
            return
        }
        setLoading(true)
        try {
            const { data } = await axios.post(
                '/api/admin/verify-password',
                { password },
                { headers: { Authorization: `Bearer ${await getToken()}` } }
            )
            if (data.success) {
                toast.success('Welcome, Admin!')
                navigate('/admin')
                // Reload to refresh context/role
                setTimeout(() => window.location.reload(), 300)
            } else {
                toast.error(data.message || 'Incorrect password')
                setPassword('')
            }
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-screen bg-gray-950 flex items-center justify-center px-4'>
            <div className='w-full max-w-md'>
                {/* Card */}
                <div className='bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl'>
                    {/* Icon */}
                    <div className='flex justify-center mb-6'>
                        <div className='w-16 h-16 bg-indigo-600/20 border border-indigo-500/30 rounded-full flex items-center justify-center'>
                            <svg className='w-8 h-8 text-indigo-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5}
                                    d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' />
                            </svg>
                        </div>
                    </div>

                    <h1 className='text-2xl font-bold text-white text-center mb-1'>Admin Access</h1>
                    <p className='text-gray-400 text-sm text-center mb-8'>
                        Enter the secret admin password to gain elevated access
                    </p>

                    {/* User check */}
                    {!user ? (
                        <div className='bg-amber-900/30 border border-amber-700/40 rounded-lg px-4 py-3 text-amber-300 text-sm text-center mb-6'>
                            ⚠️ You must be signed in to continue
                        </div>
                    ) : (
                        <div className='bg-gray-800 rounded-lg px-4 py-3 flex items-center gap-3 mb-6'>
                            <div className='w-2 h-2 bg-green-400 rounded-full'></div>
                            <span className='text-gray-300 text-sm'>Signed in — ready to authenticate</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className='space-y-4'>
                        <div>
                            <label className='block text-sm text-gray-400 mb-2'>Admin Password</label>
                            <div className='relative'>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder='Enter secret admin password'
                                    required
                                    className='w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 pr-12 text-white text-sm placeholder-gray-600 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors'
                                />
                                <button
                                    type='button'
                                    onClick={() => setShowPassword(!showPassword)}
                                    className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors'
                                >
                                    {showPassword ? (
                                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21' />
                                        </svg>
                                    ) : (
                                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        <button
                            type='submit'
                            disabled={loading || !user}
                            className='w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors duration-200 text-sm'
                        >
                            {loading ? (
                                <span className='flex items-center justify-center gap-2'>
                                    <svg className='w-4 h-4 animate-spin' fill='none' viewBox='0 0 24 24'>
                                        <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                                        <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z' />
                                    </svg>
                                    Verifying...
                                </span>
                            ) : 'Authenticate as Admin'}
                        </button>
                    </form>

                    <p className='text-center text-gray-600 text-xs mt-6'>
                        This page is not publicly linked. All attempts are logged.
                    </p>
                </div>

                <p className='text-center text-gray-700 text-xs mt-4 cursor-pointer hover:text-gray-500 transition-colors' onClick={() => navigate('/')}>
                    ← Back to site
                </p>
            </div>
        </div>
    )
}

export default AdminLogin
