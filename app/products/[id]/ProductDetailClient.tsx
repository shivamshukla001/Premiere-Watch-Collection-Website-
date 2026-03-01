'use client';
import { useCart } from '../../hooks/useCart';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, Badge, Button } from 'react-bootstrap';
import Rating from '../../../component/Rating'; // Adjust path
import Link from 'next/link';
import { useState } from 'react';
import Loader from '@/app/component/ClassicLoader';

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  rating: number;
  imageUrl: string;
  stock?: number;
}

interface ProductDetailClientProps {
  product: Product;
}


const ProductDetailClient = ({ product }: ProductDetailClientProps) => {
  const router = useRouter();
  const { addItem, items } = useCart();
  const isInCart = items.some(item => item.id === product.id);

  const [loading, setloading] = useState(false)
if(loading) {
  return <div><Loader/></div>
}
  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.name,
      price: product.price,
      imageUrl: product.imageUrl
    });
    // ✅ Navigate to cart
    router.push('/cart');
  };

  const handleShipping= ()=>{
    addItem({
      id: product.id,
      title: product.name,
      price: product.price,
      imageUrl: product.imageUrl
    });
    // ✅ Navigate to cart
    router.push('/shipping');
  }

  
  return (
    <div className="row g-5 ml-10 -mt-4">
      <div className="col-lg-6">
        <div className="position-sticky" style={{ top: '2rem' }}>
          <img
            src={product.imageUrl}
            alt={product.name}
            style={{ width: '60%', maxWidth: '400px', height: '400px', objectFit: 'cover' }}
            className="rounded shadow-lg img-fluid ml-26 mt-20"
          />
        </div>
      </div>

      <div className="col-lg-6 ml-140 -my-100">
        <h1 className="display-5 fw-bold mb-4">{product.name}</h1>
        <h2 className="text-primary fs-1 mb-4">{product.slug}</h2>
        <h2 className="text-primary fs-1 mb-4">${product.price}</h2>
        
        <div className="mb-4">
          <Rating 
            value={product.rating ?? 0} 
            readonly={true}
            size={20}
          />
        </div>

        <div className="mb-4">
          <h5>Description:</h5>
          <p className="lead">{product.description}</p>
        </div>

        <div className="row align-items-end g-3">
          <div className="col-md-6 border-2 max-w-20 p-2 text-center">
            <h5>Status:</h5>
            <span className={`badge fs-6 ${product.stock && product.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
              {product.stock && product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          <div className="col-md-6 mt-4">
            <Button onClick={handleShipping}  className="text-black font-semibold mr-4 cursor-pointer bg-[#9AA0A6] p-2">
              Buy Product
            </Button>
            {/* ✅ Redux Add to Cart + Navigate */}
            <Button 
            variant='outline'
              className="btn btn-primary cursor-pointer border-2 p-2"
              onClick={handleAddToCart}
              disabled={isInCart}
            >
              {isInCart ? '✓ Added - View Cart' : 'Add to Cart'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailClient;
