// app/api/orders/track/[orderNumber]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { trackDelhiveryShipment } from '@/lib/delhivery'

export async function GET(
  request: NextRequest,
  { params }: { params: { orderNumber: string } }
) {
  try {
    const { orderNumber } = params

    // Find order with waybill
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: true
      }
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    if (!order.waybill) {
      return NextResponse.json({
        order,
        trackingData: null,
        message: 'Shipment not yet created'
      })
    }

    // Get tracking info from Delhivery
    try {
      const trackingData = await trackDelhiveryShipment(order.waybill)
      
      // Update order status based on tracking
      if (trackingData.ShipmentData?.[0]) {
        const shipmentInfo = trackingData.ShipmentData[0].Shipment
        const status = shipmentInfo.Status?.Status || ''
        
        let shippingStatus = 'CREATED'
        if (status.includes('Delivered')) shippingStatus = 'DELIVERED'
        else if (status.includes('Out for Delivery')) shippingStatus = 'OUT_FOR_DELIVERY'
        else if (status.includes('In Transit')) shippingStatus = 'IN_TRANSIT'
        else if (status.includes('Picked')) shippingStatus = 'PICKED_UP'

        // Update order shipping status
        await prisma.order.update({
          where: { id: order.id },
          data: { shippingStatus }
        })
      }

      return NextResponse.json({
        order,
        trackingData,
        success: true
      })
    } catch (trackError) {
      console.error('Tracking error:', trackError)
      return NextResponse.json({
        order,
        trackingData: null,
        message: 'Unable to fetch tracking data'
      })
    }
  } catch (error: any) {
    console.error('Track order error:', error.message)
    return NextResponse.json(
      { error: error.message || 'Failed to track order' },
      { status: 500 }
    )
  }
}