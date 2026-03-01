export default function About() {
    return (
       <div>

      
        <main className="max-sm:hidden">
            <div className="text-center mt-24">
                <h1 className="text-6xl">Timeless Craftsmanship
                    <br />
                    Modern Precision</h1>
                <p className="mt-6 text-lg text-[#9AA0A6]">Time is precious. Wear it with purpose.</p>
            </div>


            <div className="flex gap-2 ml-110 ">
            <div  >
             <img src="https://i.pinimg.com/1200x/49/68/77/4968770b99f1281b20e697fdeb28c138.jpg" alt="year of working" className="w-50 h-50 object-cover mt-40 " />

            </div>

            <div >
                 <img src="https://i.pinimg.com/736x/d2/f2/72/d2f2728f2e1a3da2a5abd0f631e7ee1a.jpg"  alt="person image" className=" w-60 h-80 object-cover mt-10  "/>
            </div>

            <div>
                <img src="https://i.pinimg.com/1200x/38/e9/74/38e97483606fc041c2982f729e92a952.jpg" alt="watch image" className=" w-50 h-50 object-cover mt-40" />
            </div>

            </div>

        <div className="mt-8" >
            <h1 className="text-center text-3xl ">Our Story</h1>
            <p className="ml-80 mr-80 mt-8">Founded with a passion for precision and design, Dialo was created to bring premium timepieces to those who value detail, craftsmanship, and authenticity. Inspired by classic horology and refined through modern innovation, our watches are built to stand the test of time—both in performance and aesthetics.</p>
        </div>

         <div className="mt-8" >
            <h1 className="text-center text-3xl ">Our Philosophy</h1>
            <p className="ml-80 mr-80 mt-8">Founded with a passion for precision and design, Dialo was created to bring premium timepieces to those who value detail, craftsmanship, and authenticity. Inspired by classic horology and refined through modern innovation, our watches are built to stand the test of time—both in performance and aesthetics.</p>
        </div>
        </main>


        {/* For mobile device */}

         <main className="md:hidden">
            <div className="text-center mt-14">
                <h1 className="text-4xl">Timeless Craftsmanship
                    <br />
                    Modern Precision</h1>
                <p className="mt-6 text-lg text-[#9AA0A6]">Time is precious. Wear it with purpose.</p>
            </div>


            <div className="flex gap-2 ml-4 mr-4 ">
            <div  >
             <img src="https://i.pinimg.com/1200x/49/68/77/4968770b99f1281b20e697fdeb28c138.jpg" alt="year of working" className="w-50 h-30 object-cover mt-40 " />

            </div>

            <div >
                 <img src="https://i.pinimg.com/736x/d2/f2/72/d2f2728f2e1a3da2a5abd0f631e7ee1a.jpg"  alt="person image" className=" w-60 h-60 object-cover mt-10  "/>
            </div>

            <div>
                <img src="https://i.pinimg.com/1200x/38/e9/74/38e97483606fc041c2982f729e92a952.jpg" alt="watch image" className=" w-50 h-30 object-cover mt-40" />
            </div>

            </div>

        <div className="mt-8" >
            <h1 className="text-center text-3xl ">Our Story</h1>
            <p className="ml-8.5 mr-3 mt-8">Founded with a passion for precision and design, Dialo was created to bring premium timepieces to those who value detail And craftsmanship, and authenticity.</p>
        </div>

         <div className="mt-8" >
            <h1 className="text-center text-3xl ">Our Philosophy</h1>
            <p className="ml-8.5 mr-3 mt-8">Founded with a passion for precision and design, Dialo was created to bring premium timepieces to those who value detail, craftsmanship, and authenticity.</p>
        </div>
        </main>
         </div> 
    )
}