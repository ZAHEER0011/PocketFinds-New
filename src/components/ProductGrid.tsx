import { useState } from 'react';
import { ChevronDown, Grid3x3, List, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ProductCard from './ProductCard';

// Mock product data - replace with real Shopify data
const mockProducts = [
  {
    id: '1',
    title: 'Smart Wireless Earbuds Pro',
    handle: 'smart-wireless-earbuds-pro',
    description: 'Premium sound quality with active noise cancellation',
    images: [
      { id: '1', url: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400', altText: 'Wireless Earbuds' }
    ],
    variants: [{
      id: 'v1',
      title: 'Default',
      availableForSale: true,
      price: { amount: '89.99', currencyCode: 'USD' },
      compareAtPrice: { amount: '149.99', currencyCode: 'USD' }
    }],
    priceRange: {
      minVariantPrice: { amount: '89.99', currencyCode: 'USD' },
      maxVariantPrice: { amount: '89.99', currencyCode: 'USD' }
    }
  },
  {
    id: '2',
    title: 'LED Smart Bulb Set',
    handle: 'led-smart-bulb-set',
    description: '16 million colors, voice control compatible',
    images: [
      { id: '2', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', altText: 'Smart Bulb' }
    ],
    variants: [{
      id: 'v2',
      title: 'Default',
      availableForSale: true,
      price: { amount: '24.99', currencyCode: 'USD' }
    }],
    priceRange: {
      minVariantPrice: { amount: '24.99', currencyCode: 'USD' },
      maxVariantPrice: { amount: '24.99', currencyCode: 'USD' }
    }
  },
  {
    id: '3',
    title: 'Portable Phone Stand',
    handle: 'portable-phone-stand',
    description: 'Adjustable desk stand for phones and tablets',
    images: [
      { id: '3', url: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400', altText: 'Phone Stand' }
    ],
    variants: [{
      id: 'v3',
      title: 'Default',
      availableForSale: true,
      price: { amount: '15.99', currencyCode: 'USD' },
      compareAtPrice: { amount: '29.99', currencyCode: 'USD' }
    }],
    priceRange: {
      minVariantPrice: { amount: '15.99', currencyCode: 'USD' },
      maxVariantPrice: { amount: '15.99', currencyCode: 'USD' }
    }
  },
  {
    id: '4',
    title: 'USB-C Hub 7-in-1',
    handle: 'usb-c-hub-7-in-1',
    description: 'Multi-port hub with HDMI, USB 3.0, and card readers',
    images: [
      { id: '4', url: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400', altText: 'USB Hub' }
    ],
    variants: [{
      id: 'v4',
      title: 'Default',
      availableForSale: false,
      price: { amount: '39.99', currencyCode: 'USD' }
    }],
    priceRange: {
      minVariantPrice: { amount: '39.99', currencyCode: 'USD' },
      maxVariantPrice: { amount: '39.99', currencyCode: 'USD' }
    }
  }
];

const sortOptions = [
  { label: 'Best Selling', value: 'best-selling' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Newest', value: 'newest' },
  { label: 'Customer Reviews', value: 'reviews' },
];

const filterCategories = [
  'All Categories',
  'Electronics',
  'Home & Garden', 
  'Lifestyle',
  'Tech Gadgets'
];

interface ProductGridProps {
  title?: string;
  showFilters?: boolean;
  products?: any[];
}

export default function ProductGrid({ 
  title = 'All Products', 
  showFilters = true,
  products = mockProducts 
}: ProductGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('best-selling');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  const filteredProducts = products.filter(product => {
    if (selectedCategory === 'All Categories') return true;
    // Add category filtering logic here based on product data
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">{title}</h1>
          <p className="text-muted-foreground">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {showFilters && (
          <div className="flex items-center gap-3">
            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* View Mode */}
            <div className="flex items-center border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none border-0"
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none border-0"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Filters Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilterPanel(!showFilterPanel)}
              className="gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </div>
        )}
      </div>

      {/* Active Filters */}
      {selectedCategory !== 'All Categories' && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          <Badge variant="secondary" className="gap-2">
            {selectedCategory}
            <button
              onClick={() => setSelectedCategory('All Categories')}
              className="hover:bg-destructive/20 rounded-full p-0.5"
            >
              ✕
            </button>
          </Badge>
        </div>
      )}

      <div className="flex gap-8">
        {/* Filters Sidebar */}
        {showFilters && showFilterPanel && (
          <div className="hidden lg:block w-64 space-y-6">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Categories</h3>
              <div className="space-y-2">
                {filterCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                      selectedCategory === category
                        ? 'bg-brand-red text-brand-red-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <Separator />
            
            <div>
              <h3 className="font-semibold text-foreground mb-4">Price Range</h3>
              <div className="space-y-2">
                <button className="block w-full text-left px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                  Under $25
                </button>
                <button className="block w-full text-left px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                  $25 - $50
                </button>
                <button className="block w-full text-left px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                  $50 - $100
                </button>
                <button className="block w-full text-left px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                  Over $100
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="flex-1">
          {viewMode === 'grid' ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <div key={product.id} className="border rounded-lg p-4">
                  {/* List view implementation */}
                  <ProductCard product={product} showQuickView={false} />
                </div>
              ))}
            </div>
          )}

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No products found matching your criteria.</p>
              <Button
                variant="brand"
                className="mt-4"
                onClick={() => setSelectedCategory('All Categories')}
              >
                View All Products
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}