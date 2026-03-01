'use client'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../../redux/store'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function OrderDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params.id as string
  const orders = useSelector((state: RootState) => state.order.orders)
  const shipping = useSelector((state: RootState) => state.shipping.address)
  const [order, setOrder] = useState<any>(null)

  useEffect(() => {
    if (orderId) {
      const foundOrder = orders.find((o: any) => o.id === orderId)
      setOrder(foundOrder)
    }
  }, [orderId, orders])

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0F14]">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Order Not Found</h2>
          <Link 
            href="/profile/orders" 
            className="bg-[#FFA500] text-black px-6 py-3 rounded-lg font-bold hover:bg-orange-500 transition"
          >
            ← Back to Orders
          </Link>
        </div>
      </div>
    )
  }

  return (
    // <div className="min-h-screen bg-[#0B0F14] py-12 px-4">
    //   <div className="max-w-6xl mx-auto">
    //     <div className="flex items-center gap-4 mb-8">
    //       <button 
    //         onClick={() => router.back()}
    //         className="text-[#FFA500] hover:text-orange-400 text-xl font-bold"
    //       >
    //         ← Back
    //       </button>
    //       <h1 className="text-3xl font-bold text-white">Order #{order.id.slice(-8)}</h1>
    //     </div>

    //     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    //       {/* Order Summary */}
    //       <div className="lg:col-span-1 bg-[#1a1f2e]/80 backdrop-blur-sm rounded-2xl p-8 border border-[#FFA500]/20">
    //         <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
    //         <div className="space-y-4">
    //           <div className="flex justify-between">
    //             <span className="text-gray-300">Total Amount:</span>
    //             <span className="text-2xl font-bold text-[#FFA500]">₹{order.totalAmount}</span>
    //           </div>
    //           <div className="flex justify-between">
    //             <span className="text-gray-300">Date:</span>
    //             <span>{new Date(order.createdAt).toLocaleString('en-IN')}</span>
    //           </div>
    //           <div className="flex justify-between">
    //             <span className="text-gray-300">Status:</span>
    //             <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-bold">
    //               {order.status || 'Processing'}
    //             </span>
    //           </div>
    //         </div>
    //       </div>

    //       {/* Order Items */}
    //       <div className="lg:col-span-2">
    //         <h3 className="text-2xl font-bold text-white mb-6">Order Items</h3>
    //         <div className="space-y-4">
    //           {order.items.map((item: any) => (
    //             <div key={item.productId} className="bg-[#1a1f2e]/80 backdrop-blur-sm rounded-xl p-6 border border-[#FFA500]/20">
    //               <div className="flex gap-6">
    //                 <img 
    //                   src={item.image} 
    //                   alt={item.name}
    //                   className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
    //                 />
    //                 <div className="flex-1 min-w-0">
    //                   <h4 className="text-lg font-bold text-white truncate">{item.name}</h4>
    //                   <p className="text-sm text-gray-400 mt-1">Qty: {item.quantity}</p>
    //                   <p className="text-[#FFA500] font-bold mt-2">
    //                     ₹{(item.price * item.quantity).toLocaleString()}
    //                   </p>
    //                 </div>
    //               </div>
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>

    <div  className="min-h-screen bg-[#0B0F14] py-12 px-4">

      <h1 className='text-4xl ml-40 '>Order Details</h1>
      <p className='ml-300 -mt-6'>Order ID: {order.id}</p>
      <div className='border-2 w-full mt-8'></div>

      <div className='bg-[#9AA0A6] mt-4 max-w-100'>
        <h2 className='text-center mt-2 mb-2'>Your Order</h2>
        <div className='border-2 mt-6'></div>
        {order.items.map((item: any) => (
          <div key={item.productId} className=" rounded-xl p-6  m-4">
            <div className="flex gap-6">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-24 h-24 object-cover rounded-xl shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-lg font-bold text-white truncate">{item.name}</h4>
                <p className="text-sm text-white mt-1">Qty: {item.quantity}</p>
              </div>


            </div>
          </div>
        ))}
        <div className='border-2 mt-6'></div>
        <h1 className='text-xl font-bold text-white mt-4 text-center mb-4'>Total Amount: ₹{order.totalAmount}</h1>
      </div>

        <div className='border-2 w-262 ml-110 -mt-60'></div>

        <h2 className=' mt-4 ml-130 text-xl mb-30'>Delivery should be made {order.createdAt}</h2>

        <div className='border-2 w-262 ml-110 '></div>
 <h2 className='ml-130 mt-4 text-xl '>Delivery Address</h2>
 <div className=''>
      <p className='ml-130 mt-2 '>{shipping?.firstName} {shipping?.lastName} </p>
      <p className='ml-130 '>, {shipping?.city}, {shipping?.state} - {shipping?.zip}</p>
      <p className='ml-130'>Phone: {shipping?.phone}</p>
      <p className='ml-130 '>Email: {shipping?.email}</p>
      <p className='ml-130 '>Shipping Method: {shipping?.shippingMethod}</p>
</div>
    </div>
  )
}
