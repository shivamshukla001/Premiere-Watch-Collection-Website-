import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const partners = await prisma.deliveryAgent.findMany({
      where: { status: 'AVAILABLE' },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        status: true
      },
      orderBy: { name: 'asc' }
    })
    return NextResponse.json(partners)
  } catch (error) {
    return NextResponse.json({ error: 'No partners found' }, { status: 500 })
  }
}
