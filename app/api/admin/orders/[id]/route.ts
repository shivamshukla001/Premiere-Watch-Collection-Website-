import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }  // ✅ FIXED: Promise<{ id: string }>
) {
  try {
    const params = await context.params  // ✅ AWAIT params!
    console.log('🔍 Raw params:', params)
    
    const session = await getServerSession(authOptions)
    if (!session?.user?.role || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Admin only' }, { status: 403 })
    }

    // ✅ SAFE parsing
    const idString = params.id
    if (!idString || isNaN(Number(idString))) {
      console.log('❌ Invalid ID:', idString)
      return NextResponse.json({ error: 'Invalid order ID' }, { status: 400 })
    }

    const orderId = parseInt(idString)
    console.log('🔍 Looking for order ID:', orderId)

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: { select: { email: true, name: true } },
        deliveryAgent: true,
        items: true
      }
    })

    console.log('📦 Order found:', order ? `${order.orderNumber}` : 'NO')

    if (!order) {
      return NextResponse.json({ error: `Order ${orderId} not found` }, { status: 404 })
    }

    return NextResponse.json(order)
  } catch (error) {
    console.error('❌ Order API error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
