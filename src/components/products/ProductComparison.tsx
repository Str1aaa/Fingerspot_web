import type { Product } from '../../types/product';

interface ProductComparisonProps {
  products: Product[];
  onClose: () => void;
  onRemoveProduct: (productId: number) => void;
}

const ProductComparison = ({ products, onClose, onRemoveProduct }: ProductComparisonProps) => {
  if (products.length === 0) {
    return null;
  }

  // Get all unique spec labels
  const allSpecLabels = Array.from(
    new Set(products.flatMap(p => p.technicalSpecs.map(s => s.label)))
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20">
        {/* Backdrop */}
        <div
          className="fixed inset-0 transition-opacity bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        ></div>

        {/* Modal */}
        <div className="relative bg-white rounded-2xl shadow-2xl transform transition-all max-w-6xl w-full animate-scale-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 px-6 py-4 flex justify-between items-center rounded-t-2xl">
            <h2 className="text-2xl font-bold text-white">Compare Products</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6 max-h-[75vh] overflow-auto">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left p-4 bg-gray-50 rounded-tl-lg font-bold text-gray-900 w-48">
                      Specification
                    </th>
                    {products.map((product) => (
                      <th key={product.id} className="p-4 bg-gray-50 text-center">
                        <div className="space-y-3">
                          <div className="relative">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-32 object-cover rounded-lg"
                            />
                            <button
                              onClick={() => onRemoveProduct(product.id)}
                              className="absolute top-2 right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors"
                              title="Remove from comparison"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 text-sm mb-1">{product.name}</h3>
                            <p className="text-primary-600 font-bold text-lg">{product.price}</p>
                          </div>
                          <div className="flex items-center justify-center space-x-1">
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
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {/* Category */}
                  <tr className="border-t border-gray-200">
                    <td className="p-4 font-semibold text-gray-700 bg-gray-50">Category</td>
                    {products.map((product) => (
                      <td key={product.id} className="p-4 text-center">
                        <span className="badge">{product.category}</span>
                      </td>
                    ))}
                  </tr>

                  {/* Stock Status */}
                  <tr className="border-t border-gray-200">
                    <td className="p-4 font-semibold text-gray-700 bg-gray-50">Availability</td>
                    {products.map((product) => (
                      <td key={product.id} className="p-4 text-center">
                        {product.inStock ? (
                          <span className="inline-flex items-center space-x-1 text-green-600 font-semibold">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>In Stock</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center space-x-1 text-red-600 font-semibold">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                            <span>Out of Stock</span>
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Technical Specs */}
                  {allSpecLabels.map((label) => (
                    <tr key={label} className="border-t border-gray-200 hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-semibold text-gray-700 bg-gray-50">{label}</td>
                      {products.map((product) => {
                        const spec = product.technicalSpecs.find(s => s.label === label);
                        return (
                          <td key={product.id} className="p-4 text-center text-gray-900">
                            {spec ? spec.value : '-'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 flex justify-between items-center rounded-b-2xl">
            <p className="text-sm text-gray-600">
              Comparing {products.length} product{products.length !== 1 ? 's' : ''}
            </p>
            <div className="flex space-x-4">
              <button onClick={onClose} className="btn-secondary">
                Close
              </button>
              <button className="btn-primary">
                Request Quote for All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductComparison;
