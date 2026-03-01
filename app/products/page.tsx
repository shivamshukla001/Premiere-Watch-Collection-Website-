'use client';
import { useEffect, useState } from 'react';
import ProductCard from '../../component/ProductCard';
import Loader from '../component/ClassicLoader';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(products.length / productsPerPage);

  const getCurrentProducts = () => {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    return products.slice(startIndex, endIndex);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <div><Loader /></div>;

  const currentProducts = getCurrentProducts();

  return (
    <div>

    
    <div className="container max-sm:hidden mx-auto py-8 min-h-screen bg-background transition-colors duration-300">
      <h1 className="text-3xl font-bold mb-8 ml-40 text-theme-primary">All Products</h1>
      
      {/* <p className="text-theme-secondary mb-4 ml-40">
        Showing {currentProducts.length > 0 ? ((currentPage - 1) * productsPerPage) + 1 : 0} - {Math.min(currentPage * productsPerPage, products.length)} of {products.length} products
      </p> */}

      {/* Products Grid */}
      <div className="product-grid grid ml-40 mr-40 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {currentProducts.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination-container w-full py-8 mt-12">
          <div className="flex items-center justify-center gap-3">
            
            {/* Previous Button */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={{ pointerEvents: 'auto' }}
              className={`px-5 py-3 rounded-lg border-2 font-medium transition-all
                ${currentPage === 1 
                  ? 'opacity-50 cursor-not-allowed bg-theme-card border-theme text-theme-primary' 
                  : 'bg-theme-card border-theme text-theme-primary hover:border-[#3B82F6] hover:bg-theme-hover cursor-pointer'
                }`}
            >
              Previous
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                style={{ pointerEvents: 'auto' }}
                className={`px-4 py-3 rounded-lg border-2 font-medium transition-all
                  ${currentPage === page
                    ? 'bg-[#3B82F6] border-[#3B82F6] text-white cursor-default'
                    : 'bg-theme-card border-theme text-theme-primary hover:border-[#3B82F6] hover:bg-theme-hover cursor-pointer'
                  }`}
              >
                {page}
              </button>
            ))}

            {/* Next Button */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={{ pointerEvents: 'auto' }}
              className={`px-5 py-3 rounded-lg border-2 font-medium transition-all
                ${currentPage === totalPages 
                  ? 'opacity-50 cursor-not-allowed bg-theme-card border-theme text-theme-primary' 
                  : 'bg-theme-card border-theme text-theme-primary hover:border-[#3B82F6] hover:bg-theme-hover cursor-pointer'
                }`}
            >
              Next
            </button>
            
          </div>
        </div>
      )}
    </div>


    {/* for mobile device */}

      <div className="container md:hidden mx-auto py-8 min-h-screen bg-background transition-colors duration-300">
      <h1 className="text-2xl mb-8  ml-4 text-theme-primary">Trending Products</h1>
      
      {/* <p className="text-theme-secondary mb-4 ml-40">
        Showing {currentProducts.length > 0 ? ((currentPage - 1) * productsPerPage) + 1 : 0} - {Math.min(currentPage * productsPerPage, products.length)} of {products.length} products
      </p> */}

      {/* Products Grid */}
      <div className="product-grid grid ml-4 mr-4 grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {currentProducts.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination-container w-full py-2 mt-12 ml-7.5 mr-4">
          <div className="flex items-center justify-center gap-3">
            
            {/* Previous Button */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={{ pointerEvents: 'auto' }}
              className={`px-3 py-1 rounded-lg border-2 font-medium transition-all
                ${currentPage === 1 
                  ? 'opacity-50 cursor-not-allowed bg-theme-card border-theme text-theme-primary' 
                  : 'bg-theme-card border-theme text-theme-primary hover:border-[#3B82F6] hover:bg-theme-hover cursor-pointer'
                }`}
            >
              Previous
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                style={{ pointerEvents: 'auto' }}
                className={`px-3 py-2 rounded-lg border-2 font-medium transition-all
                  ${currentPage === page
                    ? 'bg-[#3B82F6] border-[#3B82F6] text-white cursor-default'
                    : 'bg-theme-card border-theme text-theme-primary hover:border-[#3B82F6] hover:bg-theme-hover cursor-pointer'
                  }`}
              >
                {page}
              </button>
            ))}

            {/* Next Button */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={{ pointerEvents: 'auto' }}
              className={`px-3 py-1 rounded-lg border-2 font-medium transition-all mr-14
                ${currentPage === totalPages 
                  ? 'opacity-50 cursor-not-allowed bg-theme-card border-theme text-theme-primary' 
                  : 'bg-theme-card border-theme text-theme-primary hover:border-[#3B82F6] hover:bg-theme-hover cursor-pointer'
                }`}
            >
              Next
            </button>
            
          </div>
        </div>
      )}
    </div>
    </div>
  );
}