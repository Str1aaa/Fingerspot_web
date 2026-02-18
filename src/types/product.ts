export interface Product {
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

export interface ProductFeature {
  name: string;
  value: string;
  icon?: string;
}

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface ProductFilter {
  categories: string[];
  priceRange: [number, number];
  inStockOnly: boolean;
  minRating: number;
  searchQuery: string;
}

export interface ComparisonState {
  products: Product[];
  maxProducts: number;
}
