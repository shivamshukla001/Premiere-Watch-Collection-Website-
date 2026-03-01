'use client';

import { Card } from 'react-bootstrap';
import { useRouter } from 'next/navigation';
import Rating from './Rating';
import { useCart } from '../app/hooks/useCart';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  stock?: number;
  slug?: string;
}

const ProductCard = ({ product }: { product: Product }) => {
  const router = useRouter();
  const { items } = useCart();

  const handleNavigate = () => {
    router.push(`/products/${product.id}`);
  };

  return (

    <div>

   
<Card className="h-100 max-sm:hidden shadow-sm border-0 product-card">

      {/* Image (Clickable) */}
      <div
        className="image-container cursor-pointer"
        onClick={handleNavigate}
      >
        <Card.Img
          variant="top"
          src={product.imageUrl}
          className="product-image"
          alt={product.name}
        />
      </div>

      <Card.Body className="d-flex flex-column p-3 h-60">

        {/* Title (Clickable) */}
        <Card.Title
          className="fs-6 fw-bold  grow cursor-pointer"
          onClick={handleNavigate}
        >
          {product.name}
        </Card.Title>

        {/* Rating */}
        <div className="">
          <Rating value={product.rating} readonly />
        </div>

        {/* Price & Info */}
        <div className="d-flex  justify-content-between align-items-end flex-column gap-1">

          <h5 className="text-primary mb-2">
            ${product.price}
          </h5>

          {product.slug && (
            <h6 className="text-secondary mb-2">
              {product.slug}
            </h6>
          )}

          {product.stock !== undefined && (
            <h6 className="mb-0">
              <span className="text-pink-400">Available Stock:</span>{' '}
              {product.stock}
            </h6>
          )}

        </div>

      </Card.Body>
    </Card>


    {/* for mobile device */}

             
<Card className="h-70 md:hidden shadow-sm border-0 product-card">

      {/* Image (Clickable) */}
      <div
        className="image-container cursor-pointer"
        onClick={handleNavigate}
      >
        <Card.Img
          variant="top"
          src={product.imageUrl}
          className="product-image"
          alt={product.name}
        />
      </div>

      <Card.Body className="d-flex flex-column p-3 h-60">

        {/* Title (Clickable) */}
        <Card.Title
          className="fs-6 fw-bold  grow cursor-pointer truncate"
          onClick={handleNavigate}
        >
          {product.name}
        </Card.Title>

        {/* Rating */}
        <div className="">
          <Rating value={product.rating} readonly />
        </div>

        {/* Price & Info */}
        <div className="d-flex  justify-content-between align-items-end flex-column gap-1">

          <h5 className="text-primary mb-2">
           Price:  ${product.price}
          </h5>

          {/* {product.slug && (
            <h6 className="text-secondary mb-2">
              {product.slug}
            </h6>
          )} */}

          {/* {product.stock !== undefined && (
            <h6 className="mb-0">
              <span className="text-pink-400">Available Stock:</span>{' '}
              {product.stock}
            </h6>
          )} */}

        </div>

      </Card.Body>
    </Card>
     </div>
  );
};

export default ProductCard;
