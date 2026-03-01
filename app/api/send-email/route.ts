import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
// ✅ FIXED: Dynamic import for ESM compatibility
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'localhost',
  port: Number(process.env.SMTP_PORT) || 1025,
  secure: false,
})

export async function POST(req: NextRequest) {
  try {
    const { to: email } = await req.json()

    // ✅ Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    // ✅ Save OTP
    await prisma.otp.deleteMany({ where: { email } })
    await prisma.otp.create({
      data: { email, otp, expiresAt }
    })

    // ✅ Send OTP via MailHog
    await transporter.sendMail({
      from: '"Dialo" <no-reply@dialo.com>',
      to: email,
      subject: 'Password Reset OTP (5 min valid)',
      html: `
        <div style="font-family: Arial; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Your OTP Code</h2>
          <div style="background: #f0f0f0; padding: 30px; border-radius: 10px; text-align: center;">
            <h1 style="font-size: 48px; color: #2563eb; margin: 0;">${otp}</h1>
          </div>
          <p style="color: #666; margin-top: 20px;">
            Valid for 5 minutes only.
          </p>
        </div>
      `,
    })

    return NextResponse.json({ 
      success: true, 
      message: 'OTP sent to your email!' 
    })

  } catch (error) {
    console.error('❌ Send OTP error:', error)
    return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 })
  }
}
