// component/Pagination.tsx
import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push('...');
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('...');
      }

      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-8 mb-8" onClick={(e) => e.stopPropagation()}>
      {/* Previous Button */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (currentPage > 1) {
            onPageChange(currentPage - 1);
          }
        }}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-lg border-2 border-[rgba(255,255,255,0.08)] bg-[#0F172A] text-white font-medium transition-all
          ${currentPage === 1 
            ? 'opacity-50 cursor-not-allowed' 
            : 'hover:border-[#3B82F6] hover:bg-[#1E293B] cursor-pointer'
          }`}
      >
        Previous
      </button>

      {/* Page Numbers */}
      <div className="flex gap-2">
        {getPageNumbers().map((page, index) => (
          <React.Fragment key={index}>
            {page === '...' ? (
              <span className="px-4 py-2 text-gray-500">...</span>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onPageChange(page as number);
                }}
                className={`px-4 py-2 rounded-lg border-2 font-medium transition-all
                  ${currentPage === page
                    ? 'bg-[#3B82F6] border-[#3B82F6] text-white'
                    : 'bg-[#0F172A] border-[rgba(255,255,255,0.08)] text-white hover:border-[#3B82F6] hover:bg-[#1E293B] cursor-pointer'
                  }`}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
          }
        }}
        disabled={currentPage === totalPages}
        className={`px-4 py-2 rounded-lg border-2 border-[rgba(255,255,255,0.08)] bg-[#0F172A] text-white font-medium transition-all
          ${currentPage === totalPages 
            ? 'opacity-50 cursor-not-allowed' 
            : 'hover:border-[#3B82F6] hover:bg-[#1E293B] cursor-pointer'
          }`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;