'use client'

import Image from "next/image";
import { IoIosArrowRoundForward } from "react-icons/io"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export default function Home() {
    const router = useRouter();

    const handleExplore = ()=>{
        router.push('/products')
    }
    return (
        <div>
        <main className="min-h-screen max-sm:hidden bg-background text-foreground transition-colors duration-300">
            <div className="mt-30 ml-40">
                <h1 className="text-5xl  ">
                    Our Best Luxury <br/> Watch Collection <br/>For You
                </h1>
                <p className="mt-10 mb-10 text-theme-secondary">
                    Every man needs a good solid watch. My favorite watch is Rolex. <br/> 
                    I own many watches but this one is my personal favorite
                </p>
            </div>
            
            <Link 
                href='/products' 
                className="bg-[#9AA0A6] hover:bg-[#7a7f83] rounded-xl text-black px-12 py-3 font-semibold ml-40 inline-block transition-all"
            >
                Explore
                <IoIosArrowRoundForward className="inline ml-2 text-2xl"/> 
            </Link>
            
            <div className="ml-230">
                <Image 
                    src='/images/watch22.png' 
                    alt="Homepage Watch Image" 
                    className="rounded-3xl -mt-84 shadow-2xl"  
                    width={400} 
                    height={400}
                />
            </div>
        </main>


        {/* FOr mobile device */}

         <main className="min-h-screen md:hidden bg-background text-foreground transition-colors duration-300">
            <div className="mt-44 ml-10">
                <h1 className="text-3xl  ">
                    Our Best <span className="text-[#7AAACE]">Luxury Watch</span> <br/>  Collection For You
                </h1>
                <p className="mt-6 mb-10 text-theme-secondary">
                    Every man needs a good solid watch. My favorite watch is <span className="text-[#7AAACE] text-lg" >Rolex</span>. <br/> 
                    
                </p>
            </div>
            
            <Button 
                 onClick={handleExplore}
                className="bg-[#7AAACE] text-black ml-33.5 cursor-pointer"
            >
                Explore More
                
            </Button>
            
            <div className="ml-230">
                <Image 
                    src='/images/watch22.png' 
                    alt="Homepage Watch Image" 
                    className="rounded-3xl -mt-84 shadow-2xl"  
                    width={400} 
                    height={400}
                />
            </div>
        </main>
        </div>


        // For mobile device

        
    );
}