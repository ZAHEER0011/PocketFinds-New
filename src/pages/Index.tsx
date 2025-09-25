import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { isShopifyConfigured, fetchCollections, fetchAllProducts } from '@/lib/shopify';

// Default collections for when Shopify is not configured
const defaultCollections = [
  {
    id: '1',
    title: 'Tech Gadgets',
    handle: 'tech-gadgets',
    description: 'Latest tech innovations',
    image: { url: 'https://images.unsplash.com/photo-1468436385273-88b7037b0e28?w=400', altText: 'Tech Gadgets' },
    icon: Zap,
  },
  {
    id: '2',
    title: 'Home Essentials',
    handle: 'home-essentials',
    description: 'Smart home solutions',
    image: { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400', altText: 'Home Essentials' },
    icon: Sparkles,
  },
  {
    id: '3',
    title: 'Trending Now',
    handle: 'trending',
    description: 'Most popular items',
    image: { url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400', altText: 'Trending Now' },
    icon: TrendingUp,
  },
];

export default function Index() {
  const [collections, setCollections] = useState<any[]>(defaultCollections);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!isShopifyConfigured()) {
        setCollections(defaultCollections);
        setFeaturedProducts([]);
        setLoading(false);
        return;
      }
      
      try {
        const [collectionsData, productsData] = await Promise.all([
          fetchCollections(12),
          fetchAllProducts(8) // featured: first 8
        ]);
        
        // Use fetched collections if available, otherwise fall back to default
        setCollections(collectionsData.length > 0 ? collectionsData : defaultCollections);
        setFeaturedProducts(productsData);
      } catch (err) {
        console.error('Shopify fetch error (Index):', err);
        setCollections(defaultCollections);
        setFeaturedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Featured Collections */}
        {/* <section className="py-16 bg-muted/20">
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
              {collections.slice(0, 3).map((collection) => (
                <Link
                  key={collection.id}
                  to={`/collections/${collection.handle}`}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={collection.image?.url || collection.image} 
                      alt={collection.image?.altText || collection.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      {collection.icon && <collection.icon className="h-5 w-5" />}
                      <span className="text-sm opacity-90">Collection</span>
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
        </section> */}
        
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
              title="Featured Products" 
              showFilters={false} 
              products={featuredProducts}
              loading={loading}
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