'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import Link from 'next/link'

export default function RegisterPage() {
/*************  ✨ Windsurf Command ⭐  *************/
/**
 * RegisterPage is a page for registering a new user.
 * The page contains a form for filling in the user's details (name, email, password, and phone number).
 * The form is validated and upon submission, the user is created and automatically signed in.
 * If the registration fails, an error message is displayed.
 */
/*******  62527813-2699-4885-a300-6720d648802c  *******/  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    phone: '' 
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleManualRegister = async (e:any) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Register via your API (already working)
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        router.push('/')
        router.refresh()
      } else {
        alert('Registration failed')
      }
    } catch (error) {
      console.error('Register error:', error)
      alert('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    
    <div className="min-h-screen flex   items-center justify-center p-8 rounded-xl ">
        <Link href='/auth/login' className="absolute ml-96 -mt-182 mr-4 text-black font-semibold">SignIn</Link>
         <h1 className="absolute font-bold mb-2 -mt-180 -ml-80 text-black text-xl">
          Dialo
        </h1>
      <div className="max-w-md w-full bg-[#9AA0A6] p-8 rounded-3xl shadow-2xl border">

        {/* Manual Register */}
        <form onSubmit={handleManualRegister} className="space-y-4 mb-6 mt-30">
      <h1 className='text-3xl text-black'>SignUp</h1>
          <div>
            <input
              type="text"
              placeholder="Enter Your Fullname"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full p-2 border bg-black rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Enter Your Email Address"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-2 border bg-black rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full p-2 border bg-black rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              minLength={6}
              required
            />
          </div>
          <div>
            <input
              type="tel"
              placeholder="Phone (optional)"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full p-2 border bg-black rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white p-4 rounded-2xl font-bold text-lg cursor-pointer disabled:opacity-50 transition-all shadow-xl"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center py-4">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-4 text-gray-500 font-medium">or continue with</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* OAuth Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => signIn('google', { callbackUrl: '/' })}
            className="w-full bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-800 p-4 rounded-2xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-3"
          >
            {/* <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            </svg> */}

             <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="26" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
            </svg>
            Continue with Google
          </button>

          <button
            onClick={() => signIn('github', { callbackUrl: '/' })}
            className="w-full bg-gray-900 border-2 border-gray-800 hover:border-black text-white p-4 rounded-2xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
           
            Continue with GitHub
          </button>
        </div>

        <p className="text-center mt-8 text-sm text-gray-600">
          Already have an account?{' '}
          <a href="/auth/login" className="font-semibold text-blue-600 hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  )
}
