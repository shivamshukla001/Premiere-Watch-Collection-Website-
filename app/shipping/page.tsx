'use client'
import { toast } from 'react-toastify'
import { useCart } from '../hooks/useCart'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../redux/store'
import { setShippingAddress } from '../redux/shippingSlice'

export default function ShippingPage() {
  const router = useRouter()
  const dispatch = useDispatch()
  const { items, totalPrice } = useCart()
  const shippingAddress = useSelector((state: RootState) => state.shipping.address)

  const [form, setForm] = useState({
    firstName: shippingAddress?.firstName || '',
    lastName: shippingAddress?.lastName || '',
    email: shippingAddress?.email || '',
    phone: shippingAddress?.phone || '',
    city: shippingAddress?.city || '',
    state: shippingAddress?.state || '',
    zip: shippingAddress?.zip || '',
    shippingMethod: shippingAddress?.shippingMethod || '',
  })

  // Load saved address on mount
  useEffect(() => {
    const saved = localStorage.getItem('shippingAddress')
    if (saved && !shippingAddress) {
      const parsed = JSON.parse(saved)
      setForm(parsed)
      dispatch(setShippingAddress(parsed))
    }
  }, [dispatch, shippingAddress])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setForm(prev => ({ ...prev, [id]: value }))
  }

  const handleFree = () => {
    setForm(prev => ({ ...prev, shippingMethod: 'FREE' }))
    toast.success('You have selected Free Shipping')
  }

  const handleExpress = () => {
    setForm(prev => ({ ...prev, shippingMethod: 'EXPRESS' }))
    toast.success('You have selected Express Shipping')
  }

  const handlepayment = () => {
    if (!items.length) {
      toast.error('Your cart is empty')
      return
    }

    const { firstName, lastName, email, phone, city, state, zip, shippingMethod } = form

    if (!firstName || !lastName || !email || !phone || !city || !state || !zip) {
      toast.error('Please fill all shipping details')
      return
    }

    if (!shippingMethod) {
      toast.error('Please select a shipping method')
      return
    }

    // ✅ SAVE TO REDUX + localStorage
    dispatch(setShippingAddress(form))
    localStorage.setItem('shippingAddress', JSON.stringify(form))
    router.push('/payment')
  }

  return (
    <main>
      <div>
        <h1 className=" absolute text-white text-2xl ml-30 -mt-12 mb-40">
          Shipping Address
        </h1>

        <div className=" bg-[#111827] max-w-180  ml-30 mt-20   rounded-2xl">
          <div className="grid  p-10 mt-30">
            <label htmlFor="firstName">Full Name</label>
            <input
              type="text"
              id="firstName"
              value={form.firstName}
              onChange={handleChange}
              className=" w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6]  mb-4 border-2 "
            />
            <br />
          </div>

          <div className="grid -mt-38.5 ml-130">
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              value={form.lastName}
              onChange={handleChange}
              className=" w-40 p-2 rounded-lg mt-2 mb-4 text-black bg-[#FFF6F6] border-2 "
            />
            <br />
          </div>

          <div className="grid p-10 -mt-14">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              value={form.email}
              onChange={handleChange}
              className=" w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6]  mb-4 border-2 "
            />
            <br />
          </div>

          <div className="grid -mt-38.5 ml-130">
            <label htmlFor="phone">Phone No</label>
            <input
              type="text"
              id="phone"
              value={form.phone}
              onChange={handleChange}
              className=" w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6]  mb-4 border-2 "
            />
            <br />
          </div>

          <div className="grid -mt-14 p-10">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              value={form.city}
              onChange={handleChange}
              className=" w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6]  mb-4 border-2 "
            />
            <br />
          </div>

          <div className="grid -mt-38.5 ml-70">
            <label htmlFor="state">State</label>
            <input
              type="text"
              id="state"
              value={form.state}
              onChange={handleChange}
              className=" w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6]  mb-4 border-2 "
            />
            <br />
          </div>

          <div className="grid -mt-29 ml-130">
            <label htmlFor="zip">Zip Code</label>
            <input
              type="text"
              id="zip"
              value={form.zip}
              onChange={handleChange}
              className=" w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6]  mb-4 border-2 "
            />
            <br />
          </div>

          <h1 className="text-lg ml-10 mb-4">Shipping Method</h1>

          <button
            className="w-60 border  ml-10 mb-10 rounded-lg bg-white text-black font-bold cursor-pointer"
            onClick={handleFree}
          >
            Free Shipping
            <p className="font-normal"> Delivery in 7-9 days</p>
          </button>

          <button
            className="w-60 border ml-14 mb-10 rounded-lg bg-black text-white font-bold cursor-pointer"
            onClick={handleExpress}
          >
            Express Shipping
            <p className="font-normal"> Delivery in 3-5 days</p>
          </button>
        </div>
      </div>

      <div className=" absolute max-w-180 w-120 -mt-122 border-2 p-4 rounded-2xl ml-220 mr-20">
        <h1 className="text-center text-lg font-bold mb-4">Your Cart</h1>

        {items.length === 0 ? (
          <p className="text-center text-gray-600">No items in cart</p>
        ) : (
          <>
            {items.map(item => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 border-b mb-3 last:border-b-0"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-sm">{item.title}</h3>
                  <p className="text-xs text-gray-600">
                    ${item.price} x {item.quantity}
                  </p>
                </div>
                <div className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}

            <div className="pt-3 border-t mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm font-bold text-green-600">
                <span>Shipping:</span>
                <span>
                  {form.shippingMethod === 'FREE' ? '$0.00' : '$8.99'}
                </span>
              </div>

              <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                <span>Total Amount:</span>
                <span>
                  ${(
                    totalPrice + 
                    (form.shippingMethod === 'FREE' ? 0 : 8.99)
                  ).toFixed(2)}
                </span>
              </div>

              <button
                onClick={handlepayment}
                className="w-full cursor-pointer mt-4 py-2 bg-[#9AA0A6] text-black rounded-lg font-bold "
              >
                Payment
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  )
}



// // app/shipping/page.tsx 
// 'use client'
// import { toast } from 'react-toastify'
// import { useCart } from '../hooks/useCart'
// import { useRouter } from 'next/navigation'
// import { useState, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { RootState } from '../redux/store'
// import { setShippingAddress } from '../redux/shippingSlice'

// export default function ShippingPage() {
//   const router = useRouter()
//   const dispatch = useDispatch()
//   const { items, totalPrice } = useCart()
//   const shippingAddress = useSelector((state: RootState) => state.shipping.address)

//   const [form, setForm] = useState({
//     fullName: shippingAddress?.fullName || '',
//     email: shippingAddress?.email || '',
//     phone: shippingAddress?.phone || '',
//     address: shippingAddress?.address || '',
//     city: shippingAddress?.city || '',
//     state: shippingAddress?.state || '',
//     pincode: shippingAddress?.pincode || '',
//     shippingMethod: shippingAddress?.shippingMethod || '',
//   })

//   // Load saved address on mount
//   useEffect(() => {
//     const saved = localStorage.getItem('shippingAddress')
//     if (saved && !shippingAddress) {
//       const parsed = JSON.parse(saved)
//       setForm(parsed)
//       dispatch(setShippingAddress(parsed))
//     }
//   }, [dispatch, shippingAddress])

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { id, value } = e.target
//     setForm(prev => ({ ...prev, [id]: value }))
//   }

//   const handleFree = () => {
//     setForm(prev => ({ ...prev, shippingMethod: 'FREE' }))
//     toast.success('You have selected Free Shipping')
//   }

//   const handleExpress = () => {
//     setForm(prev => ({ ...prev, shippingMethod: 'EXPRESS' }))
//     toast.success('You have selected Express Shipping')
//   }

//   const handlepayment = () => {
//     if (!items.length) {
//       toast.error('Your cart is empty')
//       return
//     }

//     const { fullName, email, phone, address, city, state, pincode, shippingMethod } = form

//     if (!fullName || !email || !phone || !address || !city || !state || !pincode) {
//       toast.error('Please fill all shipping details')
//       return
//     }

//     if (!shippingMethod) {
//       toast.error('Please select a shipping method')
//       return
//     }

//     // ✅ SAVE TO REDUX + localStorage
//     dispatch(setShippingAddress(form))
//     localStorage.setItem('shippingAddress', JSON.stringify(form))
//     router.push('/payment')
//   }

//   return (
//     <main>
//       <div>
//         <h1 className="absolute text-white text-2xl ml-30 -mt-12 mb-40">
//           Shipping Address
//         </h1>

//         <div className="bg-[#111827] max-w-180 ml-30 mt-20 rounded-2xl">
//           <div className="grid p-10 mt-30">
//             <label htmlFor="fullName">Full Name</label>
//             <input
//               type="text"
//               id="fullName"
//               value={form.fullName}
//               onChange={handleChange}
//               className="w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6] mb-4 border-2"
//               placeholder="John Doe"
//             />
//           </div>

//           <div className="grid p-10 -mt-14">
//             <label htmlFor="email">Email</label>
//             <input
//               type="email"
//               id="email"
//               value={form.email}
//               onChange={handleChange}
//               className="w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6] mb-4 border-2"
//               placeholder="john@example.com"
//             />
//           </div>

//           <div className="grid -mt-38.5 ml-130">
//             <label htmlFor="phone">Phone No</label>
//             <input
//               type="tel"
//               id="phone"
//               value={form.phone}
//               onChange={handleChange}
//               className="w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6] mb-4 border-2"
//               placeholder="9876543210"
//               maxLength={10}
//             />
//           </div>

//           <div className="grid -mt-14 p-10">
//             <label htmlFor="address">Complete Address</label>
//             <textarea
//               id="address"
//               value={form.address}
//               onChange={handleChange}
//               className="w-full p-2 rounded-lg mt-2 text-black bg-[#FFF6F6] mb-4 border-2"
//               placeholder="House No, Street, Area, Landmark"
//               rows={3}
//             />
//           </div>

//           <div className="grid p-10 -mt-14">
//             <label htmlFor="city">City</label>
//             <input
//               type="text"
//               id="city"
//               value={form.city}
//               onChange={handleChange}
//               className="w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6] mb-4 border-2"
//               placeholder="Mumbai"
//             />
//           </div>

//           <div className="grid -mt-38.5 ml-70">
//             <label htmlFor="state">State</label>
//             <input
//               type="text"
//               id="state"
//               value={form.state}
//               onChange={handleChange}
//               className="w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6] mb-4 border-2"
//               placeholder="Maharashtra"
//             />
//           </div>

//           <div className="grid -mt-29 ml-130">
//             <label htmlFor="pincode">Pincode</label>
//             <input
//               type="text"
//               id="pincode"
//               value={form.pincode}
//               onChange={handleChange}
//               className="w-40 p-2 rounded-lg mt-2 text-black bg-[#FFF6F6] mb-4 border-2"
//               placeholder="400001"
//               maxLength={6}
//             />
//           </div>

//           <h1 className="text-lg ml-10 mb-4">Shipping Method</h1>

//           <button
//             className="w-60 border ml-10 mb-10 rounded-lg bg-white text-black font-bold cursor-pointer"
//             onClick={handleFree}
//           >
//             Free Shipping
//             <p className="font-normal">Delivery in 7-9 days</p>
//           </button>

//           <button
//             className="w-60 border ml-14 mb-10 rounded-lg bg-black text-white font-bold cursor-pointer"
//             onClick={handleExpress}
//           >
//             Express Shipping
//             <p className="font-normal">Delivery in 3-5 days</p>
//           </button>
//         </div>
//       </div>

//       <div className="absolute max-w-180 w-120 -mt-122 border-2 p-4 rounded-2xl ml-220 mr-20">
//         <h1 className="text-center text-lg font-bold mb-4">Your Cart</h1>

//         {items.length === 0 ? (
//           <p className="text-center text-gray-600">No items in cart</p>
//         ) : (
//           <>
//             {items.map(item => (
//               <div
//                 key={item.id}
//                 className="flex items-center gap-3 p-3 border-b mb-3 last:border-b-0"
//               >
//                 <img
//                   src={item.imageUrl}
//                   alt={item.title}
//                   className="w-16 h-16 object-cover rounded-lg"
//                 />
//                 <div className="flex-1">
//                   <h3 className="font-bold text-sm">{item.title}</h3>
//                   <p className="text-xs text-gray-600">
//                     ${item.price} x {item.quantity}
//                   </p>
//                 </div>
//                 <div className="font-bold">
//                   ${(item.price * item.quantity).toFixed(2)}
//                 </div>
//               </div>
//             ))}

//             <div className="pt-3 border-t mt-4 space-y-2">
//               <div className="flex justify-between text-sm">
//                 <span>Subtotal:</span>
//                 <span>${totalPrice.toFixed(2)}</span>
//               </div>

//               <div className="flex justify-between text-sm font-bold text-green-600">
//                 <span>Shipping:</span>
//                 <span>
//                   {form.shippingMethod === 'FREE' ? '$0.00' : '$8.99'}
//                 </span>
//               </div>

//               <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
//                 <span>Total Amount:</span>
//                 <span>
//                   ${(
//                     totalPrice + 
//                     (form.shippingMethod === 'FREE' ? 0 : 8.99)
//                   ).toFixed(2)}
//                 </span>
//               </div>

//               <button
//                 onClick={handlepayment}
//                 className="w-full cursor-pointer mt-4 py-2 bg-[#9AA0A6] text-black rounded-lg font-bold"
//               >
//                 Payment
//               </button>
//             </div>
//           </>
//         )}
//       </div>
//     </main>
//   )
// }
