import { useState } from 'react';
import type { Product } from '../../types/product';
import ProductDetailModal from './ProductDetailModal';

interface ProductCardProps {
  product: Product;
  index: number;
  isInComparison: boolean;
  onToggleComparison: (product: Product) => void;
  comparisonFull: boolean;
}

const ProductCard = ({ product, index, isInComparison, onToggleComparison, comparisonFull }: ProductCardProps) => {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <>
      <div
        className="card group cursor-pointer animate-fade-in-up"
        style={{ animationDelay: `${index * 0.05}s` }}
      >
        {/* Image */}
        <div className="relative overflow-hidden rounded-xl mb-6 bg-gradient-to-br from-gray-100 to-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
            <span className="badge bg-white text-primary-600 shadow-lg">
              {product.category}
            </span>
            {product.badge && (
              <span className="badge bg-primary-600 text-white shadow-lg">
                {product.badge}
              </span>
            )}
          </div>

          {/* Stock Status */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">
                Out of Stock
              </span>
            </div>
          )}

          {/* Comparison Checkbox */}
          <div className="absolute bottom-4 right-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (!isInComparison && comparisonFull) {
                  alert('Maximum 3 products can be compared');
                  return;
                }
                onToggleComparison(product);
              }}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                isInComparison
                  ? 'bg-primary-600 text-white shadow-lg scale-110'
                  : 'bg-white/90 text-gray-600 hover:bg-white hover:scale-110'
              }`}
              title="Add to comparison"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div onClick={() => setShowDetail(true)}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-2">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                  } fill-current`}
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          {/* Features */}
          <div className="space-y-2 mb-6">
            {product.specs.slice(0, 3).map((spec, idx) => (
              <div key={idx} className="flex items-start text-sm text-gray-600">
                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>{spec}</span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <div>
              <p className="text-xs text-gray-500 mb-1">Starting from</p>
              <p className="text-primary-600 font-bold text-xl">{product.price}</p>
            </div>
            <button className="btn-primary py-2.5 px-5 text-sm">
              View Details
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetail && (
        <ProductDetailModal
          product={product}
          onClose={() => setShowDetail(false)}
        />
      )}
    </>
  );
};

export default ProductCard;
