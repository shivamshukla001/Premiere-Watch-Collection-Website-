import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(req: NextRequest) {
  try {
    const { email, otp } = await req.json()

    // ✅ Verify OTP
    const validOtp = await prisma.otp.findFirst({
      where: {
        email,
        otp,
        expiresAt: { gt: new Date() }
      }
    })

    if (!validOtp) {
      return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 })
    }

    // ✅ Delete used OTP
    await prisma.otp.delete({ where: { id: validOtp.id } })

    // ✅ Generate reset token (store in session or DB)
    const resetToken = Math.random().toString(36).substring(2) + Date.now().toString(36)
    
    return NextResponse.json({ 
      success: true, 
      resetToken,
      message: 'OTP verified! Proceed to reset password.' 
    })

  } catch (error) {
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}
