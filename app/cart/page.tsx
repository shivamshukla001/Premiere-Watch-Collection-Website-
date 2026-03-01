'use client';
import { useCart } from '../hooks/useCart';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {Button} from "@/components/ui/button"
export default function CartPage() {
  const { items, totalPrice, removeItem, changeQuantity, emptyCart } = useCart();

  const router = useRouter();
  if (items.length === 0) {
    return (
      <div className="container py-10 text-center">
        <svg className="w-24 h-24 mx-auto mb-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.293 1.293A1 1 0 004.414 13L3 12m0 0h2l.4 2" />
        </svg>
        <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
        <Link href="/products" className="btn btn-warning px-8 py-3 rounded-pill font-bold text-dark">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-6">
            <h1 className="display-5 text-4xl ml-30 fw-bold text-white">Shopping Cart</h1>
            <div className='w-full bg-white h-0.5 mt-8'></div>
            {/* <button onClick={emptyCart} className="btn btn-outline-light">
              Clear Cart
            </button> */}
          </div>

          {items.map((item) => ( 
            <div key={item.id} className="row align-items-center bg-glass p-4 rounded-3 mb-4">
              <div className="col-md-2">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  style={{ width: '24%', maxWidth: '400px', height: '200px', objectFit: 'cover' }}
                  className="rounded shadow-lg img-fluid ml-26 mt-10"
                />
                {/* <h1 className='text-white'>{item.title}</h1> */}
              </div>
              
              <div className="absolute col-md-4 ml-140 -mt-50  ">
                <h1 className="fw-bold mb-4">{item.title}</h1>
                <p className="text-muted mb-0">${item.price}</p>
              </div>
              <div className="col-md-3">
                <div className=" absolute -mt-30 ">
                  <button
                    className="btn btn-outline-light btn-sm px-3 ml-138 "
                    onClick={() => changeQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="fw-bold px-3 py-1 bg-glass rounded-pill">{item.quantity}</span>
                  <button
                    className="btn btn-outline-light btn-sm px-3"
                    onClick={() => changeQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              {/* <div className="col-md-3 text-end">
                <h5 className="text-gold mb-3">${(item.price * item.quantity).toFixed(2)}</h5>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div> */}
            </div>
          ))} 
        </div>

        <div className=" relative top-0 bg-[#9AA0A6] ml-300  w-60 rounded-2xl font-bold text-black">
          <div className="bg-glass p-5 rounded-3 " style={{ top: '20px' }}>
            <h3 className="fw-bold text-black mb-4 text-center">Order Summary</h3>
            <div className="d-flex justify-content-between mb-10">
              <span>Total ({items.length} items):</span>
              <span className="text-gold fw-bold fs-4">${totalPrice.toFixed(2)}</span>
            </div>
            <Button onClick={() => router.push('/shipping')} className=" bg-black w-full p-2  text-white fw-bold py-4 rounded-pill mb-3 fs-5 cursor-pointer ">
              Proceed to Shipping →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
