import { Alert, AlertTitle, Skeleton } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { placeDummyOrder } from '../../store/actions';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const StripePayment = () => {
  const dispatch = useDispatch();
  const { totalPrice } = useSelector((state) => state.carts);
  const { user, selectedUserCheckoutAddress } = useSelector((state) => state.auth);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const [loading, setLoading] = useState(false);
  const [localErrorMessage, setLocalErrorMessage] = useState("");
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    const sendData = {
      addressId: selectedUserCheckoutAddress?.addressId,
      pgName: "Dummy",
      pgPaymentId: `DUMMY-${Date.now()}`,
      pgStatus: "succeeded",
      pgResponseMessage: `Demo order placed for ${user.email}`,
      amount: Number(totalPrice),
    };

    dispatch(placeDummyOrder(sendData, navigate, toast, setLoading, setLocalErrorMessage));
  };

  if (isLoading || loading) {
    return (
      <div className='max-w-lg mx-auto'>
        <Skeleton />
      </div>
    )
  }


  return (
    <div className='max-w-md mx-auto p-6 bg-white shadow-md rounded-lg mt-16 border'>
      <h2 className='text-2xl font-semibold mb-3'>Dummy Payment</h2>
      <p className='text-gray-600 mb-2'>
        This demo flow skips real payment and places the order directly.
      </p>
      <p className='text-gray-700 mb-1 font-medium'>Total: ${totalPrice}</p>
      <p className='text-sm text-slate-500 mb-6'>
        Stripe Payment is simulated. No real payment is processed. This is for demonstration purposes only.
      </p>

      {(errorMessage || localErrorMessage) && (
        <Alert severity='error' className='mb-4'>
          <AlertTitle>Error</AlertTitle>
          {localErrorMessage || errorMessage}
        </Alert>
      )}

      <button
        type='button'
        onClick={handlePlaceOrder}
        className='w-full bg-slate-900 text-white py-3 rounded-md font-semibold hover:bg-slate-800 transition'
      >
        Place Dummy Order
      </button>
    </div>
  )
}

export default StripePayment