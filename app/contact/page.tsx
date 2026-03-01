export default function contact() {
    return (

        <div>

        
        <section className="max-sm:hidden" >
            <div>
                <h1 className="text-4xl mt-30 ml-80">Talk To our <br />
                   <span className="text-[#9AA0A6]">Customer</span> Support</h1>
                <p className="text-[#9AA0A6] ml-80 mt-4" >Get in Touch with Our Team for any Question</p>
                <p className="ml-80 mt-4 ">Always open to collaboration.</p>
                <p className="ml-80 mt-4">We are here to help you.</p>
                <p className="ml-80 mt-4">Feel free to reach out.</p>
            </div>

            <div className="ml-200 bg-[#111827]  border-2 border-[rgba(255,255,255,0.06)] border-solid rounded-lg w-80 p-10 -mt-60">
                <p className="text-white text-center mb-4 font-semibold">Please Enter Your Information</p>
                <div className="flex gap-2">
                <input className="p-2 mt-4 w-30 bg-[#0F172A] focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid " type="text" placeholder="Name"  required />
                <input className="p-2 mt-4 w-30 bg-[#0F172A] focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid  " type="email" placeholder="Email" required  />
                </div>
                 <div className="flex gap-2">
                <input className="p-2 mt-4 w-30 bg-[#0F172A] focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid " type="text" placeholder="Phone No." required />
                <input className="p-2 mt-4 w-30 bg-[#0F172A] focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid " type="email" placeholder="Location" required  />
                </div>

                 
    
                <textarea className="p-2 mt-4 w-62 max-h-20 min-h-20 focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid bg-[#0F172A]"  placeholder="Message" required  />
                
                <button className="bg-[#0F172A] p-2 mt-4 w-62 cursor-pointer focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid">Submit</button>
            </div>

            
        </section>


      {/* for mobile device */}

      <section className="md:hidden" >
            <div>
                <h1 className="text-2xl mt-10 text-center">Talk To our <br />
                   <span className="text-[#7AAACE]">Customer</span> Support</h1>
                
            </div>

            <div className=" bg-[#111827]  border-2 border-[rgba(255,255,255,0.06)] border-solid rounded-lg w-80 p-10 mt-10 ml-8">
                <p className="text-white text-center mb-4 font-semibold">Please Enter Your Information</p>
                <div className="flex gap-2">
                <input className="p-2 mt-4 w-30 bg-[#0F172A] focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid " type="text" placeholder="Name"  required />
                <input className="p-2 mt-4 w-30 bg-[#0F172A] focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid  " type="email" placeholder="Email" required  />
                </div>
                 <div className="flex gap-2">
                <input className="p-2 mt-4 w-30 bg-[#0F172A] focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid " type="text" placeholder="Phone No." required />
                <input className="p-2 mt-4 w-30 bg-[#0F172A] focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid " type="email" placeholder="Location" required  />
                </div>

                 
    
                <textarea className="p-2 mt-4 w-62 max-h-20 min-h-20 focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid bg-[#0F172A]"  placeholder="Message" required  />
                
                <button className="bg-[#0F172A] p-2 mt-4 w-62 cursor-pointer focus:border-[#3B82F6]  border-2 border-[rgba(255, 255, 255, 0.08)] border-solid">Submit</button>
            </div>

            
        </section>
        </div>
    );
}