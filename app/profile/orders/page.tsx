'use client'
import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
export default function OrdersPage() {
  const orders = useSelector((state: RootState) => state.order.orders)
  const router = useRouter()

  if (!orders?.length) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <p className="text-center text-gray-500 text-xl py-12">No orders yet.</p>
        <Link href="/products" className="block text-center text-blue-600 hover:underline">
          Continue Shopping →
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl">Your Orders</h1>
        <Link 
          href="/profile" 
          className="text-blue-600 hover:underline font-medium"
        >
          ← Back to Profile
        </Link>
      </div>

      <div className="grid gap-6">
        {orders.map((order: any) => (
          <div
            key={order.id}
            onClick={() => router.push(`/profile/orders/${order.id}`)}  // ✅ FIXED PATH
            className="group border border-gray-200 p-8 rounded-xl cursor-pointer hover:shadow-xl hover:border-blue-300 transition-all duration-300 bg-black text-white"
          >
            {/* Your existing order card JSX here */}
            <div className="flex justify-between items-start mb-6">
              <p className="font-bold text-xl">Order #{order.id.slice(-8)}</p>
              <span className="px-4 py-2 bg-green-100 text-green-800 text-sm rounded-full font-medium">
                {order.status || 'Processing'}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-3xl font-bold text-green-600 mb-2">₹{order.totalAmount}</p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString('en-IN')}
                </p>
              </div>
              
              <div className="space-y-3 max-w-100">
                {order.items.slice(0, 2).map((item: any) => (
                  <div key={item.productId} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div>
                      <p className="font-semibold truncate max-w-[200px] text-black">{item.name}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
                {order.items.length > 2 && (
                  <div className="text-center text-sm text-gray-500 p-3 bg-gray-100 rounded-lg">
                    +{order.items.length - 2} more items
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
