import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

// Mock featured collections data
const featuredCollections = [
  {
    id: '1',
    title: 'Tech Gadgets',
    handle: 'tech-gadgets',
    description: 'Latest tech innovations',
    image: 'https://images.unsplash.com/photo-1468436385273-88b7037b0e28?w=400',
    productCount: 156,
    icon: Zap,
  },
  {
    id: '2',
    title: 'Home Essentials',
    handle: 'home-essentials',
    description: 'Smart home solutions',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
    productCount: 89,
    icon: Sparkles,
  },
  {
    id: '3',
    title: 'Trending Now',
    handle: 'trending',
    description: 'Most popular items',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
    productCount: 43,
    icon: TrendingUp,
  },
];

// Mock featured products (subset of main products)
const featuredProducts = [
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
      availableForSale: true,
      price: { amount: '39.99', currencyCode: 'USD' }
    }],
    priceRange: {
      minVariantPrice: { amount: '39.99', currencyCode: 'USD' },
      maxVariantPrice: { amount: '39.99', currencyCode: 'USD' }
    }
  }
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Featured Collections */}
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 border-brand-red text-brand-red">
                Popular Categories
              </Badge>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                Shop by Category
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover curated collections of products designed to enhance your lifestyle
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredCollections.map((collection) => (
                <Link
                  key={collection.id}
                  to={`/collections/${collection.handle}`}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.title}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <collection.icon className="h-5 w-5" />
                      <span className="text-sm opacity-90">{collection.productCount} products</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{collection.title}</h3>
                    <p className="text-sm opacity-90 mb-4">{collection.description}</p>
                    <Button variant="secondary" size="sm" className="group-hover:bg-white group-hover:text-primary">
                      Explore Collection
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        
        {/* Featured Products */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <Badge variant="outline" className="mb-4 border-brand-red text-brand-red">
                  Handpicked for You
                </Badge>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-2">
                  Featured Products
                </h2>
                <p className="text-muted-foreground">
                  Our most popular and highest-rated products
                </p>
              </div>
              
              <Button variant="brand-outline" asChild>
                <Link to="/products">
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <ProductGrid 
              title="" 
              showFilters={false} 
              products={featuredProducts}
            />
          </div>
        </section>
        
        {/* Newsletter & CTA */}
        <section className="py-16 bg-gradient-premium text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-heading font-bold mb-4">
                Never Miss a Deal
              </h2>
              <p className="text-lg opacity-90 mb-8">
                Subscribe to our newsletter and be the first to know about exclusive offers, 
                new arrivals, and limited-time discounts.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-brand-red"
                />
                <Button variant="brand" size="lg">
                  Subscribe Now
                </Button>
              </div>
              
              <div className="flex items-center justify-center gap-8 text-sm opacity-75">
                <span>✓ Exclusive deals</span>
                <span>✓ Early access</span>
                <span>✓ No spam, ever</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}