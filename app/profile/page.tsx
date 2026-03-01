import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { CgProfile } from "react-icons/cg";
import { MdOutlineMail } from "react-icons/md";
import { TbWorld } from "react-icons/tb";
import { FaLanguage } from "react-icons/fa6";
export default async function ProfilePage() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return <p className="text-center mt-20">Not authenticated</p>
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  })

  if (!user) return null

  return (
    <main className="min-h-screen flex justify-center bg-[#0B0F14]">
     

        <div className=' max-w-100 py-4 mt-20 px-6 rounded-lg mr-60'>
          <span><CgProfile className='text-[#FFA500] text-6xl ml-10  '/></span>
          <h1 className='text-2xl mt-4'>{user.name}</h1>
          <h1 className=' mt-2'>{user.email}</h1>

          <Link href="/profile/orders" className='bg-[#D9D9D9] text-black px-4 py-2 rounded-lg mt-6 font-bold inline-block'>Order History</Link>
        </div>
        <div className='max-w-160 mt-20 '>
          <h1 className=" text-2xl  text-white ml-20">Personal Information</h1>
          <p className='ml-20 mt-4'>Manage Your Personal information, including Phone No and Email Address where You can Be Contacted</p>

          <div className='bg-[#D9D9D9] max-w-50 py-4 px-6 rounded-lg mt-10 ml-20'>
              <h2 className=' text-black'>Name</h2>
              <span><CgProfile className='absolute text-[#FFA500] text-2xl ml-38 -mt-10 '/></span>
              <p className=' text-black text-[14px]'>{user.name}</p>
          </div>

          <div className='bg-[#D9D9D9] max-w-50 py-4 px-6 rounded-lg -mt-19 ml-100'>
              <h2 className=' text-black'>Email</h2>
              <span><MdOutlineMail className='absolute text-[#FFA500]  text-2xl ml-38 -mt-10 '/></span>
              <p className=' text-black text-[14px]'>{user.email}</p>
          </div>

          <div className='bg-[#D9D9D9] max-w-50 py-4 px-6 rounded-lg mt-10 ml-20'>
              <h2 className=' text-black'>Region</h2>
              <span><TbWorld className='absolute text-[#FFA500]  text-2xl ml-38 -mt-10 '/></span>
              <p className=' text-black text-[14px]'>{user.region || 'Asia, India'}</p>
          </div>

          <div className='bg-[#D9D9D9] max-w-50 py-4 px-6 rounded-lg -mt-19 ml-100'>
              <h2 className=' text-black'>Language</h2>
              <span><FaLanguage className='absolute text-[#FFA500]  text-2xl ml-38 -mt-10 mr-10 '/></span>
              <p className=' text-black text-[14px]'>{user.language || 'English'}</p>
          </div>
        </div>

    </main>
  )
}
