'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function OrderConfirmed(){
  const router = useRouter();

  return (
    <main className="min-h-screen ml-20 -mt-20 flex flex-col items-center justify-center bg-[#0B0F14] text-white">
      <div className="bg-[#9AA0A6] p-10 rounded-lg text-center max-w-md">
        <h1 className="text-3xl font-bold text-black mb-4">
          🎉 Order Confirmed
        </h1>

        <p className="text-black mb-6">
          Thank you for your purchase! Your order has been placed successfully.
        </p>

        <Button
          onClick={() => router.push('/products')}
          className="bg-black cursor-pointer text-white px-6 py-3 rounded font-bold hover:opacity-90"
        >
          Continue Shopping
        </Button>
      </div>
    </main>
  );
}
