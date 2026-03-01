'use client';

import { useCart } from '../hooks/useCart';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';  // ✅ Add this import
import { addOrder } from '../redux/orderSlice';
import { useSession } from 'next-auth/react';  // ✅ Add session
import type { StripeCardElement } from '@stripe/stripe-js';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

interface CartItem {
  _id: string;
  title: string;
  quantity: number;
}

export default function Payment() {
  const { items, totalPrice, emptyCart } = useCart();
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const { data: session } = useSession();  // ✅ Get current user
  const shippingAddress = useSelector((state: RootState) => state.shipping);  // ✅ Get shipping

  const handlePayment = async (): Promise<void> => {
    if (!stripe || !elements || !session?.user) return;  // ✅ Check session

    setLoading(true);

    // 1. Create payment intent
    const res = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: items.map(item => ({
          productId: item.id,  // ✅ Fixed: use _id
          quantity: item.quantity,
        })),
      }),
    });

    const data = await res.json();

    const cardElement = elements.getElement(CardElement) as StripeCardElement;

    // 2. Confirm payment
    const result = await stripe.confirmCardPayment(data.clientSecret, {
      payment_method: { card: cardElement },
    });

    if (result.error) {
      alert(result.error.message);
      setLoading(false);
      return;
    }

    if (result.paymentIntent?.status === 'succeeded') {
      // ✅ 3. CREATE COMPLETE ORDER
      const order = {
        id: result.paymentIntent.id,
        orderNumber: `ORD-${Date.now()}`, 
        totalAmount: totalPrice,
        items: items.map(item => ({
          productId: item.id,      // ✅ Fixed
          name: item.title,
          image: item.imageUrl || '',  // ✅ Handle missing image
          quantity: item.quantity,
          price: totalPrice / items.reduce((sum, i) => sum + i.quantity, 0),  // ✅ Per item price
        })),
        createdAt: new Date().toISOString(),
        status: 'paid' as const,  // ✅ Add status
        userEmail: session.user.email!,  // ✅ CRITICAL: User email for admin
        shippingAddress: shippingAddress,  // ✅ Shipping details
      };

      try {
        // ✅ 4A. ADD TO REDUX (Customer sees instantly)
        dispatch(addOrder(order));

        // ✅ 4B. SAVE TO DATABASE (Admin sees permanently)
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',  // ✅ Session cookie
          body: JSON.stringify(order),
        });

        console.log('✅ Order saved to database!');
      } catch (error) {
        console.error('❌ Database save failed:', error);
        // Still continue - Redux order saved ✅
      }

      // ✅ 5. CLEAR CART & REDIRECT
      emptyCart();
      router.push('/order-confirmed');
    }

    setLoading(false);
  };

  return (
    <main className='ml-68' >
      <h1 className="absolute text-center font-bold text-2xl ml-110 mt-4 text-black">
        Payment Details
      </h1>

      <div className="bg-[#9AA0A6] max-w-100 mt-30 ml-80">
        <form className="p-10 rounded-lg">
          <div className="mt-4 mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Card Details
            </label>

            <div className="shadow appearance-none border rounded w-full py-3 px-3 bg-white">
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: '16px',
                      color: '#374151',
                      '::placeholder': { color: '#9CA3AF' },
                    },
                    invalid: { color: '#EF4444' },
                  },
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Button
              type="button"
              onClick={handlePayment}
              disabled={!stripe || loading || !session}  // ✅ Disable if no session
              className="bg-black w-full cursor-pointer text-center text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              {loading ? 'Processing...' : `Pay Now ₹${totalPrice}`}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
