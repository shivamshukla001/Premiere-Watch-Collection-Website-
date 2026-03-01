import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

export default function Footer() {
    return (
       <div>

      
        <footer className=" max-sm:hidden mt-20  h-20 bg-theme-footer border-t border-theme w-full flex items-center justify-between px-12 text-theme-secondary transition-colors duration-300">
            <h1 className="text-lg ml-22 font-bold">Dialo</h1>
            <p className="text-sm ml-20">Copyright 2026 @ Dialo</p>
            <ul className="flex gap-10 text-xl mr-20">
                <a href="#" className="hover:text-[#3B82F6] transition-colors cursor-pointer">
                    <FaInstagram />
                </a>
                <a href="#" className="hover:text-[#3B82F6] transition-colors cursor-pointer">
                    <FaTwitter />
                </a>
                <a href="#" className="hover:text-[#3B82F6] transition-colors cursor-pointer">
                    <FaFacebook />
                </a>
            </ul>
        </footer>


        {/* For mobile devices */}

        <footer className=" md:hidden mt-20  h-20 bg-theme-footer border-t border-theme w-full flex items-center justify-between px-12 text-theme-secondary transition-colors duration-300">
            <h1 className="text-lg  font-bold">Dialo</h1>
            <p className="text-sm ml-20">Copyright 2026 @ Dialo</p>
            {/* <ul className="flex gap-10 text-xl mr-20">
                <a href="#" className="hover:text-[#3B82F6] transition-colors cursor-pointer">
                    <FaInstagram />
                </a>
                <a href="#" className="hover:text-[#3B82F6] transition-colors cursor-pointer">
                    <FaTwitter />
                </a>
                <a href="#" className="hover:text-[#3B82F6] transition-colors cursor-pointer">
                    <FaFacebook />
                </a>
            </ul> */}
        </footer>
         </div> 
    )
}