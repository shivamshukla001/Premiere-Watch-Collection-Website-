'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'email' | 'otp'>('email')
  const [otp, setOtp] = useState('')
  const router = useRouter()

  const sendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: email }),
    })

    const data = await response.json()
    
    if (response.ok) {
      setMessage('✅ OTP sent! Check your MailHog.')
      setStep('otp')
    } else {
      setMessage('❌ Failed to send OTP.')
    }
    setLoading(false)
  }

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // TODO: Verify OTP API call here
    setMessage('✅ OTP verified! Reset your password.')
    // router.push('/reset-password') // After OTP verification
  }

  return (
    <div className="min-h-screen flex items-center justify-center -mt-10">
      <div className="max-w-md w-full bg-[#9AA0A6] p-8 border-2 rounded-2xl shadow-xl">
        
        {/* Email Step */}
        {step === 'email' && (
          <>
            <h1 className="text-3xl font-bold text-center text-black mb-8">Forgot Password</h1>
            <form onSubmit={sendOtp}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border border-gray-300 bg-black rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-gray-900 text-white"
                required
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white p-2 rounded-xl font-bold hover:bg-gray-900 transition-all disabled:bg-gray-500 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending OTP...' : 'Send Reset OTP'}
              </button>
            </form>
          </>
        )}

        {/* OTP Step */}
        {step === 'otp' && (
          <>
            <h1 className="text-3xl font-bold text-center text-black mb-8">Enter OTP</h1>
            <p className="text-center text-black mb-6">Sent to <strong>{email}</strong></p>
            <form onSubmit={verifyOtp}>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                maxLength={6}
                className="w-full p-2 border border-gray-300 bg-black rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-gray-900 text-white text-center font-mono text-lg tracking-widest"
                required
              />
              <button
                type="submit"
                className="w-full bg-black text-white p-2 rounded-xl font-bold hover:bg-gray-900 transition-all"
              >
                Verify OTP & Reset Password
              </button>
            </form>
          </>
        )}

        {message && (
          <p className={`mt-4 text-center p-3 rounded-xl font-medium ${
            message.includes('✅') 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {message}
          </p>
        )}

        <p className="text-center mt-6">
          <button 
            onClick={() => setStep('email')} 
            className="text-black font-semibold hover:underline mr-4"
          >
            Change Email
          </button>
          <button onClick={() => router.push('/auth/login')} className="text-black font-semibold hover:underline">
            Back to Login
          </button>
        </p>
      </div>
    </div>
  )
}
