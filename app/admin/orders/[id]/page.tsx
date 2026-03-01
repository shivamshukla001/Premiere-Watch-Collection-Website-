'use client'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

export default function OrderAssignPage() {
  const params = useParams()
  const orderId = Number(params.id)
  const { data: session } = useSession()
  
  const [order, setOrder] = useState(null)
  const [deliveryPartners, setDeliveryPartners] = useState([])
  const [selectedPartner, setSelectedPartner] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // ✅ Fetch order details
  useEffect(() => {
    fetch(`/api/admin/orders/${orderId}`)
      .then(res => {
        if (!res.ok) throw new Error('Order not found')
        return res.json()
      })
      .then(setOrder)
      .catch(() => setLoading(false))
  }, [orderId])

  // ✅ Fetch available delivery partners
  useEffect(() => {
    fetch('/api/admin/delivery-partners?status=AVAILABLE')
      .then(res => res.json())
      .then(setDeliveryPartners)
      .finally(() => setLoading(false))
  }, [])

  const assignPartner = async () => {
    setSaving(true)
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/assign`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deliveryAgentId: selectedPartner })
      })

      if (res.ok) {
        alert('✅ Delivery partner assigned successfully!')
        window.location.href = '/admin/orders'
      } else {
        alert('❌ Failed to assign partner')
      }
    } catch (error) {
      alert('❌ Error assigning partner')
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl text-gray-600 animate-pulse">Loading order details...</div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg mt-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          
          <h1 className="text-3xl font-bold text-gray-900">
            Assign Delivery Partner
          </h1>
        </div>
        <div className="text-sm text-gray-500">
          Order #{order?.orderNumber}
        </div>
      </div>

      {order ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Order Details */}
          <div className="bg-black p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-4">Order Details</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Customer:</strong> {order.user?.email || 'N/A'}</p>
              <p><strong>Total:</strong> ₹{order.totalAmount?.toLocaleString()}</p>
              
              <p><strong>Status:</strong> 
                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                  order.status === 'PAID' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {order.status}
                </span>
              </p>
              {order.deliveryAgent && (
                <p><strong>Current:</strong> {order.deliveryAgent.name}</p>
              )}
            </div>
          </div>

          {/* Assign Partner */}
          <div>
            <label className="block text-sm font-bold mb-4 text-black">
              Select Delivery Partner ({deliveryPartners.length} available)
            </label>
            <select
              value={selectedPartner}
              onChange={(e) => setSelectedPartner(e.target.value)}
              className="w-full p-4 border-2 border-gray-800 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-lg"
              disabled={saving}
            >
              <option value="" className=''>Choose partner...</option>
              {deliveryPartners.map((partner: any) => (
                <option className='text-black' key={partner.id} value={partner.id}>
                  🚚 {partner.name} | {partner.phone} | {partner.email}
                </option>
              ))}
            </select>
            
            <button
              onClick={assignPartner}
              disabled={!selectedPartner || saving}
              className="mt-6 w-full bg-green-600 text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
            >
              {saving ? 'Assigning...' : '✅ Assign Delivery Partner'}
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold mb-2">Order not found</h2>
          <Link href="/admin/orders" className="text-blue-600 hover:underline">
            ← Back to Orders
          </Link>
        </div>
      )}
    </div>
  )
}
