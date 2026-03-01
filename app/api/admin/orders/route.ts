import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.role || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Admin required' }, { status: 403 })
    }

    const orders = await prisma.order.findMany({
      include: {
        user: { select: { email: true } },
        deliveryAgent: true,  // ✅ Include delivery agent
        items: true
      },
      orderBy: { createdAt: 'desc' }
    })

    console.log('📦 List API:', orders.length, 'orders')
    return NextResponse.json(orders)
  } catch (error) {
    console.error('❌ List API error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
