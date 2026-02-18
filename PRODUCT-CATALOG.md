# Advanced Product Catalog Documentation

## Overview
The product catalog features advanced filtering, comparison, and dynamic data management capabilities.

## Features

### 1. Dynamic Product Data Model

#### Product Interface
```typescript
interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  price: string;
  description: string;
  specs: string[];
  features: ProductFeature[];
  technicalSpecs: TechnicalSpec[];
  inStock: boolean;
  rating: number;
  reviews: number;
  badge?: string;
}
```

#### Key Features:
- **Structured data**: Organized product information
- **Feature objects**: Icon, name, value for visual display
- **Technical specs**: Detailed specifications for comparison
- **Stock tracking**: Real-time availability status
- **Rating system**: Customer reviews and ratings
- **Badges**: Highlight special products (Best Seller, New, Premium, Enterprise)

### 2. Advanced Filtering System

#### Filter Options:
- **Category Filter**: Multi-select checkbox filtering
- **Search**: Full-text search across name, description, and specs
- **Stock Status**: Show only in-stock products
- **Rating Filter**: Minimum rating threshold (1-5 stars)
- **Sort Options**: Name, Price, Rating

#### Filter Logic:
```typescript
// Filters are applied in sequence:
1. Category filter (if selected)
2. Search query (if provided)
3. Stock status (if enabled)
4. Minimum rating (if set)
5. Sort by selected criteria
```

#### Features:
- **Real-time filtering**: Instant results as filters change
- **Filter persistence**: Maintains state during session
- **Clear filters**: One-click reset
- **Active filter indicator**: Shows when filters are applied
- **Result count**: Displays number of matching products

### 3. Product Comparison

#### Capabilities:
- **Compare up to 3 products** simultaneously
- **Side-by-side comparison** table
- **All specifications** displayed
- **Visual indicators** for stock status
- **Easy management**: Add/remove products from comparison
- **Persistent state**: Comparison list maintained while browsing

#### Comparison Features:
- Product images and basic info
- Price comparison
- Rating comparison
- Category badges
- Stock availability
- Complete technical specifications
- Remove individual products
- Request quote for all compared products

### 4. Product Detail Modal

#### Information Displayed:
- **High-quality product image**
- **Complete description**
- **Key features** with icons
- **Technical specifications** table
- **Price and availability**
- **Customer ratings**
- **Category and badges**

#### Actions:
- Request quote
- Close modal
- View full specifications

## Component Architecture

### Pages
- **Products.tsx**: Main product catalog page with filtering and comparison

### Components
- **ProductCard.tsx**: Individual product display card
- **ProductFilter.tsx**: Sidebar filter controls
- **ProductDetailModal.tsx**: Detailed product information modal
- **ProductComparison.tsx**: Side-by-side comparison modal

### Types
- **product.ts**: TypeScript interfaces for type safety

### Data
- **mockData.ts**: Product data (ready for API integration)

## Usage Examples

### Adding a New Product
```typescript
const newProduct: Product = {
  id: 9,
  name: 'Product Name',
  category: 'Category',
  image: 'image-url',
  price: 'Rp X.XXX.XXX',
  description: 'Product description',
  specs: ['Spec 1', 'Spec 2'],
  features: [
    { name: 'Feature', value: 'Value', icon: '🔥' }
  ],
  technicalSpecs: [
    { label: 'Label', value: 'Value' }
  ],
  inStock: true,
  rating: 4.5,
  reviews: 100,
  badge: 'New'
};
```

### Filtering Products
```typescript
// Category filter
toggleCategory('Fingerprint');

// Search
setSearchQuery('face recognition');

// Stock filter
setInStockOnly(true);

// Rating filter
setMinRating(4);

// Sort
setSortBy('rating');
```

### Product Comparison
```typescript
// Add to comparison
toggleComparison(product);

// Show comparison modal
setShowComparison(true);

// Remove from comparison
onRemoveProduct(productId);
```

## State Management

### Filter State
```typescript
const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
const [searchQuery, setSearchQuery] = useState('');
const [inStockOnly, setInStockOnly] = useState(false);
const [minRating, setMinRating] = useState(0);
const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
```

### Comparison State
```typescript
const [comparisonProducts, setComparisonProducts] = useState<Product[]>([]);
const [showComparison, setShowComparison] = useState(false);
```

## Performance Optimizations

### useMemo Hooks
- **Categories**: Computed once from product list
- **Filtered Products**: Recalculated only when filters change
- **Prevents unnecessary re-renders**

### Lazy Loading Ready
- Component structure supports intersection observer
- Image lazy loading can be easily added
- Pagination ready

## API Integration Guide

### Replace Mock Data
```typescript
// Before
import { products } from '../data/mockData';

// After
const [products, setProducts] = useState<Product[]>([]);

useEffect(() => {
  fetch('/api/products')
    .then(res => res.json())
    .then(data => setProducts(data));
}, []);
```

### Filter API Calls
```typescript
// Send filters to backend
const fetchProducts = async (filters: ProductFilter) => {
  const response = await fetch('/api/products', {
    method: 'POST',
    body: JSON.stringify(filters),
  });
  return response.json();
};
```

## Responsive Design

### Breakpoints
- **Mobile**: Single column grid
- **Tablet**: 2 column grid
- **Desktop**: 3 column grid
- **Sidebar**: Collapsible on mobile

### Mobile Features
- Touch-friendly filters
- Swipeable comparison table
- Optimized modal sizes
- Responsive images

## Accessibility

- **Keyboard navigation**: Full support
- **Screen readers**: Semantic HTML
- **Focus states**: Visible indicators
- **ARIA labels**: Proper labeling
- **Color contrast**: WCAG compliant

## Future Enhancements

- [ ] Pagination for large product lists
- [ ] Advanced search with filters
- [ ] Product recommendations
- [ ] Wishlist functionality
- [ ] Recently viewed products
- [ ] Product variants (colors, sizes)
- [ ] Bulk actions
- [ ] Export comparison as PDF
- [ ] Share comparison link
- [ ] Product reviews and ratings submission
- [ ] Image gallery with zoom
- [ ] Video demonstrations
- [ ] 3D product views
- [ ] Live chat for product inquiries

## Testing Recommendations

### Unit Tests
- Filter logic
- Sort functionality
- Comparison state management
- Search algorithm

### Integration Tests
- Filter + search combination
- Add/remove from comparison
- Modal interactions
- API integration

### E2E Tests
- Complete user flow
- Filter and purchase
- Compare and request quote
- Mobile responsiveness
