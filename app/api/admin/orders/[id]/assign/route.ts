import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }  // ✅ FIXED: Async params
) {
  try {
    // ✅ AWAIT async params
    const params = await context.params
    console.log('🔍 Assign API - params:', params.id)

    const session = await getServerSession(authOptions)
    if (!session?.user?.role || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Admin only' }, { status: 403 })
    }

    // ✅ SAFE ID parsing
    const idString = params.id
    if (!idString || isNaN(Number(idString))) {
      return NextResponse.json({ error: 'Invalid order ID' }, { status: 400 })
    }

    const orderId = parseInt(idString)
    const { deliveryAgentId } = await request.json()

    console.log('🔄 Assigning order', orderId, 'to partner', deliveryAgentId)

    // ✅ Use your actual OrderStatus enum (check schema.prisma)
    const order = await prisma.order.update({
      where: { id: orderId },
      data: { 
        deliveryAgentId: parseInt(deliveryAgentId),
        status: 'PENDING'  // ✅ FIXED: Use valid enum value
      },
      include: { 
        deliveryAgent: true,
        user: { select: { email: true } }
      }
    })

    // Update partner status
    await prisma.deliveryAgent.update({
      where: { id: parseInt(deliveryAgentId) },
      data: { status: 'BUSY' }
    })

    console.log('✅ SUCCESS:', order.orderNumber, 'assigned to', order.deliveryAgent?.name)
    return NextResponse.json({ success: true, order })
  } catch (error: any) {
    console.error('❌ Assign FULL ERROR:', error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
