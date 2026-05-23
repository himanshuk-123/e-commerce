import React from 'react'
import { useSelector } from 'react-redux'

const Profile = () => {
  const { user } = useSelector((state) => state.auth)
  const accountType = user?.roles?.includes('ROLE_ADMIN')
    ? 'Admin'
    : user?.roles?.includes('ROLE_SELLER')
      ? 'Seller'
      : 'Customer'

  return (
    <div>
      <h1 className='text-3xl font-bold text-slate-900 mb-6'>Profile</h1>
      <div className='grid gap-4 md:grid-cols-2'>
        <div className='rounded-xl border border-slate-200 p-5 bg-slate-50'>
          <p className='text-sm text-slate-500'>Username</p>
          <p className='text-lg font-semibold'>{user?.username || 'Guest'}</p>
        </div>
        <div className='rounded-xl border border-slate-200 p-5 bg-slate-50'>
          <p className='text-sm text-slate-500'>Email</p>
          <p className='text-lg font-semibold'>{user?.email || 'Not available'}</p>
        </div>
        <div className='rounded-xl border border-slate-200 p-5 bg-slate-50'>
          <p className='text-sm text-slate-500'>Role</p>
          <p className='text-lg font-semibold'>
            {user?.roles?.join(', ') || 'User'}
          </p>
        </div>
        <div className='rounded-xl border border-slate-200 p-5 bg-slate-50'>
          <p className='text-sm text-slate-500'>Account Type</p>
          <p className='text-lg font-semibold'>{accountType}</p>
        </div>
      </div>
    </div>
  )
}

export default Profile