// app/api/orders/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { OrderStatus } from '@prisma/client'
import { createDelhiveryShipment } from '@/lib/delhivery'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const body = await request.json()

    console.log('🧪 Creating order for:', body.userEmail)

    // ✅ STEP 1: Find user by email
    const user = await prisma.user.findUnique({
      where: { email: body.userEmail }
    })

    if (!user) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    // ✅ STEP 2: Validate shipping address
    const shipping = body.shippingAddress
    if (!shipping || !shipping.fullName || !shipping.phone || !shipping.address || !shipping.city || !shipping.state || !shipping.pincode) {
      return NextResponse.json({ error: 'Complete shipping address is required' }, { status: 400 })
    }

    // ✅ STEP 3: Create Order with shipping details
    const order = await prisma.order.create({
      data: {
        orderNumber: body.orderNumber,
        totalAmount: body.totalAmount,
        status: OrderStatus.CONFIRMED,
        userId: user.id,
        
        // Save shipping address in order
        shippingName: shipping.fullName,
        shippingEmail: shipping.email || body.userEmail,
        shippingPhone: shipping.phone,
        shippingAddress: shipping.address,
        shippingCity: shipping.city,
        shippingState: shipping.state,
        shippingZip: shipping.pincode,
        
        paymentMethod: body.paymentMethod || 'Prepaid',
        shippingStatus: 'PENDING'
      }
    })

    console.log('✅ Order created:', order.id)

    // ✅ STEP 4: Create Order Items
    const orderItems = []
    for (const item of body.items) {
      const orderItem = await prisma.orderItem.create({
        data: {
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          imageUrl: item.image,
          productId: parseInt(item.productId),
          orderId: order.id
        }
      })
      orderItems.push(orderItem)
    }

    console.log('✅ Order items created:', orderItems.length)

    // ✅ STEP 5: Create Delhivery Shipment
    let waybill: string | null = null
    let trackingUrl: string | null = null
    let shippingStatus = 'PENDING'

    try {
      console.log('📦 Attempting Delhivery shipment creation...')
      
      const delhiveryRes = await createDelhiveryShipment({
        order_id: body.orderNumber,
        customer_name: shipping.fullName,
        phone: shipping.phone,
        email: shipping.email || body.userEmail,
        address: shipping.address,
        city: shipping.city,
        state: shipping.state,
        pincode: shipping.pincode,
        payment_mode: body.paymentMethod === 'COD' ? 'COD' : 'Prepaid',
        cod_amount: body.paymentMethod === 'COD' ? body.totalAmount : 0,
        total_amount: body.totalAmount,
        products: body.items.map((item: any) => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price
        }))
      })

      if (delhiveryRes.success && delhiveryRes.waybill) {
        waybill = delhiveryRes.waybill
        trackingUrl = `https://www.delhivery.com/track/package/${waybill}`
        shippingStatus = 'CREATED'
        console.log('✅ Delhivery shipment created! Waybill:', waybill)
      } else {
        console.error('❌ Delhivery shipment failed:', delhiveryRes.error)
        shippingStatus = 'FAILED'
      }
    } catch (err: any) {
      console.error('❌ Delhivery API error:', err.message)
      shippingStatus = 'FAILED'
      // Don't fail the order, just log the error
    }

    // ✅ STEP 6: Update Order with shipment info
    const updatedOrder = await prisma.order.update({
      where: { id: order.id },
      data: {
        waybill,
        trackingUrl,
        shippingStatus
      },
      include: {
        items: true
      }
    })

    console.log('✅ Order updated with shipping info. Status:', shippingStatus)

    return NextResponse.json({
      success: true,
      orderId: order.id,
      orderNumber: order.orderNumber,
      waybill,
      trackingUrl,
      shippingStatus,
      order: updatedOrder
    })
    
  } catch (error: any) {
    console.error('❌ Order creation error:', error.message)
    return NextResponse.json({ 
      error: error.message || 'Failed to create order' 
    }, { status: 500 })
  }
}

// GET endpoint to fetch orders (optional - for your admin/user dashboard)
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      include: {
        items: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ orders })
  } catch (error: any) {
    console.error('❌ Fetch orders error:', error.message)
    return NextResponse.json({ 
      error: error.message || 'Failed to fetch orders' 
    }, { status: 500 })
  }
}