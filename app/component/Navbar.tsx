'use client'
import { useSession, signOut } from 'next-auth/react'
import Link from "next/link"
import { useState } from 'react'
import CartBadge from "@/component/CartBadge"
import ClassicLoader from './ClassicLoader'
import { DropdownMenuIcons } from './DropDown'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { NavigationMenuDemo } from './NavbarMenu'

export default function Navbar() {
  const { data: session, status } = useSession()
  const [showAdminDropdown, setShowAdminDropdown] = useState(false)
  const router = useRouter()

  if (status === 'loading') {
    return (
      <nav className="bg-theme-navbar transition-colors duration-300">
        <div></div>
        <h1 className="ml-12 mt-2  text-theme-primary">Dialo</h1>
        
        <ul className="absolute flex text-center items-center ml-170 gap-6 -mt-6 text-theme-primary">
          <Link href='/' className="hover:text-[#3B82F6] transition-colors">Home</Link>
          <Link href='/about' className="hover:text-[#3B82F6] transition-colors">About</Link>
          <Link href='/products' className="hover:text-[#3B82F6] transition-colors">Product</Link>
          <Link href='/contact' className="hover:text-[#3B82F6] transition-colors">Contact</Link>
          <CartBadge/>
        </ul>
        <div className="text-end -mt-4 mr-12">
          <span className="mr-4 bg-[#D9D9D9] text-black rounded-full px-2 py-1">
           <ClassicLoader />
          </span>
        </div>
      </nav>
    )
  }

  const isAdmin = session?.user?.role === 'ADMIN'

  return (
   <div>

   
    <nav className="relative bg-theme-navbar max-sm:hidden transition-colors duration-300 py-4">
      <Link href="/">
        <img 
          src="/images/logoz.png" 
          alt="Logo" 
          className="absolute w-14 h-14 -mt-3 ml-31" 
        />
      </Link>
      <h1 className=" ml-42  text-theme-primary font-bold text-2xl">Dialo</h1>

      <ul className="absolute flex text-center items-center ml-170 gap-6 -mt-6 text-theme-primary">
        <Link href='/' className="hover:text-[#8491a7] transition-colors">Home</Link>
        <Link href='/about' className="hover:text-[#8491a7] transition-colors">About</Link>
        <Link href='/products' className="hover:text-[#8491a7]  transition-colors">Product</Link>
        <Link href='/contact' className="hover:text-[#8491a7]  transition-colors">Contact</Link>
        <CartBadge/>
      </ul>

      <div className="text-end -mt-7.5 mr-12 flex items-center justify-end gap-6">
        {session ? (
          <>
            <span>
              <Button className="bg-theme-card border-theme text-theme-primary hover:bg-theme-hover"> 
                Hi, {session.user?.name?.split(' ')[0] || 'User'} 
              </Button>
{/*               
              {isAdmin && (
                <span className="absolute -ml-23 mt-2 text-red-500 font-bold text-xs">👑</span>
              )} */}
            </span>

            <DropdownMenuIcons/>
          </>
        ) : (
          <>
            <Button
              variant='outline'
              onClick={() => router.push('/auth/register')}
              className='cursor-pointer bg-theme-card border-theme text-theme-primary hover:bg-theme-hover'
            >
              Sign Up
            </Button>
            <Button 
              onClick={() => router.push('/auth/login')} 
              className='cursor-pointer bg-[#3B82F6] text-white hover:bg-[#2563EB]'
            >
              Sign in
            </Button>
          </>
        )}
      </div>
    </nav>


        {/* For mobile device */}

         <nav className=" bg-theme-navbar md:hidden transition-colors duration-300 py-4">
      <Link href="/">
        <img 
          src="/images/logoz.png" 
          alt="Logo" 
          className="absolute w-14 h-14 -mt-2 " 
        />
      </Link>
      {/* <h1 className=" ml-42  text-theme-primary font-bold text-2xl">Dialo</h1> */}

      {/* <ul className="absolute flex text-center items-center gap-6 ml-10 mt-6 text-theme-primary">
        <Link href='/' className="hover:text-[#8491a7] transition-colors">Home</Link>
        <Link href='/about' className="hover:text-[#8491a7] transition-colors">About</Link>
        <Link href='/products' className="hover:text-[#8491a7]  transition-colors">Product</Link>
        <Link href='/contact' className="hover:text-[#8491a7]  transition-colors">Contact</Link>
        <CartBadge/>
      </ul> */}

      <NavigationMenuDemo/>

      <div className="text-end -mt-9 ml-16 mr-4 flex items-center justify-end gap-6">
        {session ? (
          <>
            <span>
              <Button className="bg-theme-card border-theme text-theme-primary hover:bg-theme-hover"> 
                Hi, {session.user?.name?.split(' ')[0] || 'User'} 
              </Button>
{/*               
              {isAdmin && (
                <span className="absolute -ml-23 mt-2 text-red-500 font-bold text-xs">👑</span>
              )} */}
            </span>

            <DropdownMenuIcons/>
          </>
        ) : (
          <>
            <Button
              variant='outline'
              onClick={() => router.push('/auth/register')}
              className='cursor-pointer bg-theme-card border-theme text-theme-primary hover:bg-theme-hover'
            >
              Sign Up
            </Button>
            <Button 
              onClick={() => router.push('/auth/login')} 
              className='cursor-pointer bg-[#3B82F6] text-white hover:bg-[#2563EB]'
            >
              Sign in
            </Button>
          </>
        )}
      </div>
    </nav>
    </div> 
  )
}