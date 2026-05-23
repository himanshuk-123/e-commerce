import React from 'react'
import { useSelector } from 'react-redux'

const Orders = () => {
  const { user } = useSelector((state) => state.auth)
  const orderHistory = localStorage.getItem(`ORDER_HISTORY_${user?.email}`)
    ? JSON.parse(localStorage.getItem(`ORDER_HISTORY_${user?.email}`))
    : []

  return (
    <div>
      <h1 className='text-3xl font-bold text-slate-900 mb-6'>My Orders</h1>

      {orderHistory.length === 0 ? (
        <div className='rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500'>
          No orders found yet. Place a demo order to see it here.
        </div>
      ) : (
        <div className='space-y-4'>
          {orderHistory.map((order, index) => (
            <div key={order.orderId || index} className='rounded-xl border border-slate-200 p-5 bg-slate-50'>
              <div className='flex flex-wrap items-center justify-between gap-3'>
                <div>
                  <p className='text-sm text-slate-500'>Order ID</p>
                  <p className='font-semibold'>{order.orderId || index + 1}</p>
                </div>
                <div>
                  <p className='text-sm text-slate-500'>Status</p>
                  <p className='font-semibold'>{order.orderStatus || 'Order Accepted'}</p>
                </div>
                <div>
                  <p className='text-sm text-slate-500'>Amount</p>
                  <p className='font-semibold'>${order.totalAmount ?? order?.payment?.amount ?? '0'}</p>
                </div>
                <div>
                  <p className='text-sm text-slate-500'>Payment</p>
                  <p className='font-semibold'>{order.paymentMethod || order?.payment?.pgName || 'Dummy'}</p>
                </div>
              </div>
              <p className='text-sm text-slate-500 mt-4'>
                {order.orderDate ? new Date(order.orderDate).toLocaleString() : 'Recently placed'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders