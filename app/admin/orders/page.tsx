'use client'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { setAllOrders, setLoading } from '../../redux/orderSlice'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AdminOrdersPage() {
    const dispatch = useDispatch()
    const router = useRouter()
    const { data: session, status } = useSession()
    const { allOrders, loading: reduxLoading } = useSelector((state: RootState) => state.order)
    const [error, setError] = useState('')
    const [pageLoading, setPageLoading] = useState(true)

    console.log('🔍 Session:', session)
    console.log('🔍 Session status:', status)
    console.log('🔍 User role:', session?.user?.role)

    useEffect(() => {
        if (status === 'loading') {
            setPageLoading(true)
            return
        }

        setPageLoading(false)

        if (!session?.user) {
            console.log('🚫 No session, redirecting to login')
            router.push('/login')
            return
        }

        if (session.user.role !== 'ADMIN') {
            console.log('🚫 Not admin, redirecting to profile. Role:', session.user.role)
            router.push('/profile')
            return
        }

        console.log('✅ Admin confirmed, fetching orders...')

        dispatch(setLoading(true))
        fetch('/api/admin/orders', {
            credentials: 'include',
            cache: 'no-store'
        })
            .then(res => {
                console.log('📡 API Response status:', res.status)
                if (!res.ok) {
                    throw new Error(`Admin access denied: ${res.status}`)
                }
                return res.json()
            })
            .then((orders: any[]) => {
                console.log('📦 Orders received:', orders.length)
                dispatch(setAllOrders(orders))
                dispatch(setLoading(false))
            })
            .catch(err => {
                console.error('❌ Fetch error:', err)
                setError('Failed to load orders. Please try again.')
                dispatch(setLoading(false))
            })
    }, [dispatch, router, session, status])

    if (pageLoading || status === 'loading') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-lg text-gray-600 animate-pulse">Loading admin dashboard...</div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#0B0F14] p-8 mt-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div className='-mt-10 ml-2'>
                        {/* <Link href="/admin" className="text-blue-600 hover:underline mr-4 text-lg font-medium">
                            ← Back to Dashboard
                        </Link> */}
                        <h1 className="text-3xl font-bold text-[#E6E6E6]">
                            All Orders ({allOrders.length})
                        </h1>
                    </div>
                    <div className="text-sm text-gray-500">
                        Logged in as: {session?.user?.email} ({session?.user?.role})
                    </div>
                </div>

                {error ? (
                    <div className="bg-red-50 border border-red-200 text-red-800 px-8 py-6 rounded-xl mb-8">
                        <h3 className="font-semibold mb-2">Access Error</h3>
                        <p>{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                        >
                            Retry
                        </button>
                    </div>
                ) : allOrders.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-xl shadow-lg">
                        <div className="text-6xl mb-4">📦</div>
                        <p className="text-gray-500 text-xl mb-4">No orders yet</p>
                        <p className="text-gray-400 text-sm">Orders will appear here when customers make purchases</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Recent Orders ({allOrders.length})
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">Order ID</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">Customer</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">Total</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">Status</th>
                                        {/* ✅ NEW DELIVERY COLUMN HEADER */}
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">Delivery</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {allOrders.map((order: any) => (
                                        <tr key={order.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 font-mono text-sm text-black">
                                                #{order.orderNumber || `ORD-${String(order.id).padStart(4, '0')}`}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-black">
                                                {order.user?.email || order.userEmail || 'N/A'}
                                            </td>
                                            <td className="px-6 py-4 font-bold text-green-600">
                                                ₹{order.totalAmount?.toLocaleString() || '0'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                    order.status === 'PAID' ? 'bg-green-100 text-green-800' :
                                                    order.status === 'DELIVERED' ? 'bg-blue-100 text-blue-800' :
                                                    order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                                                    order.status === 'ASSIGNED' ? 'bg-purple-100 text-purple-800' :
                                                    'bg-gray-100 text-gray-800'
                                                }`}>
                                                    {order.status || 'PENDING'}
                                                </span>
                                            </td>
                                            {/* ✅ NEW DELIVERY COLUMN */}
                                            <td className="px-6 py-4">
                                                {order.deliveryAgent ? (
                                                    <span className="text-green-600 font-medium flex items-center gap-1">
                                                        <span>🚚</span>
                                                        {order.deliveryAgent.name}
                                                    </span>
                                                ) : (
                                                    <Link 
                                                        href={`/admin/orders/${order.id}`}
                                                        className="text-blue-600 hover:underline text-sm font-medium"
                                                    >
                                                        Assign Now
                                                    </Link>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN') : 'N/A'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {/* ✅ NEW FOOTER */}
                        <div className="px-6 py-4 bg-gray-50 border-t">
                            <p className="text-sm text-gray-600">
                                🚚 Click "Assign Now" to assign delivery partner. 
                                Orders with assigned partners show delivery agent name.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
