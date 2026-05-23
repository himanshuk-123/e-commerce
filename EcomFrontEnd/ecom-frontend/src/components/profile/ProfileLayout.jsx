import React from 'react'
import { Outlet } from 'react-router-dom'

const ProfileLayout = () => {
  return (
    <div className='min-h-[calc(100vh-100px)] bg-slate-50 py-10'>
      <div className='w-[92%] mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6'>
        <aside className='rounded-2xl bg-slate-900 text-white shadow-xl p-6'>
          <h2 className='text-2xl font-bold mb-2'>My Account</h2>
          <p className='text-slate-300 text-sm'>Profile, addresses, and order history.</p>
          <div className='mt-6 space-y-3 text-sm'>
            <div className='rounded-xl bg-slate-800 px-4 py-3'>Profile</div>
            <div className='rounded-xl bg-slate-800 px-4 py-3'>Orders</div>
          </div>
        </aside>
        <main className='rounded-2xl bg-white shadow-xl p-6 border border-slate-200'>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default ProfileLayout