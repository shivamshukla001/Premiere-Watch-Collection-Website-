'use client'
import { signIn, getProviders } from 'next-auth/react'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [providers, setProviders] = useState(null)
  const router = useRouter()

  useEffect(() => {
    ; (async () => {
      const res = await getProviders()
      setProviders(res)
    })()
  }, [])

  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    const res = await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirect: false
    })

    if (res?.ok) {
      router.push('/products')
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="max-w-md w-full bg-[#9AA0A6] p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-black mb-8 -mt-4 -ml-2">Login</h1>

        <form onSubmit={handleCredentialsLogin}>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="w-full p-2 border border-gray-300 bg-black rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-2 border border-gray-300 bg-black rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="w-full  text-center bg-black text-white p-2 rounded-xl font-bold hover:bg-gray-900 cursor-pointer transition-all"
          >
            Login
          </button>
        </form>

        {providers?.google && (
          <button

            onClick={() => signIn('google')}
            className="w-full mt-4 bg-black text-white text-center  p-2 rounded-xl font-bold hover:bg-gray-900 transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="26" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
            </svg>
            Continue with Google
          </button>


        )}

        <div className="text-center space-x-4 mt-6">
          <Link href="/auth/register" className="text-gray-900 font-semibold underline">Register</Link>
          <Link href="/auth/forgot-password" className=" underline text-gray-900 font-semibold">Forgot Password?</Link>
        </div>
      </div>
    </div>
  )
}
