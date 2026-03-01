
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductDetailClient from './ProductDetailClient'; // ✅ Client component
import { Button } from '@/components/ui/button';
import {AccordionDemo} from '../../component/Accordian';
// import { useState } from 'react';
import { Loader } from 'lucide-react';

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const productId = parseInt(id);
  //  const [loading, setloading] = useState(false)
  // if(loading) {
  //   return <div><Loader/></div>
  // }
  
  if (isNaN(productId)) {
    notFound();
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
    
    
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="container py-5">
      <div className="ml-34 mt-6">
        <Link  href="/products" className="flex border-2 w-36 p-2 items-center gap-2 text-sm rounded-lg text-gray-600 hover:text-gray-800">
          ← Back to Products
        </Link>
      </div>

      {/* ✅ Pass product to CLIENT component */}
      <ProductDetailClient product={product} />

      <h1 className='ml-36 mt-126 text-3xl underline '>Accordian</h1>
      <AccordionDemo />
    </div>
  );
}
