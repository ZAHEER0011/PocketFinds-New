import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Share2, Minus, Plus, ShoppingCart, Shield, Truck, RotateCcw } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/shopify';
import { toast } from '@/hooks/use-toast';

// Mock product data - replace with real Shopify query
const mockProduct = {
  id: '1',
  title: 'Smart Wireless Earbuds Pro',
  handle: 'smart-wireless-earbuds-pro',
  description: 'Experience premium sound quality with our latest Smart Wireless Earbuds Pro featuring active noise cancellation, premium drivers, and all-day battery life.',
  descriptionHtml: '<p>Experience premium sound quality with our latest <strong>Smart Wireless Earbuds Pro</strong> featuring:</p><ul><li>Active noise cancellation</li><li>Premium drivers for crystal-clear audio</li><li>All-day battery life (8+ hours)</li><li>IPX7 water resistance</li><li>Touch controls</li></ul>',
  images: [
    { id: '1', url: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800', altText: 'Wireless Earbuds' },
    { id: '2', url: 'https://images.unsplash.com/photo-1590658165838-15c82bec42c8?w=800', altText: 'Wireless Earbuds Side View' },
    { id: '3', url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800', altText: 'Wireless Earbuds Case' }
  ],
  variants: [
    {
      id: 'v1',
      title: 'Black',
      availableForSale: true,
      quantityAvailable: 15,
      price: { amount: '89.99', currencyCode: 'USD' },
      compareAtPrice: { amount: '149.99', currencyCode: 'USD' },
      selectedOptions: [{ name: 'Color', value: 'Black' }]
    },
    {
      id: 'v2', 
      title: 'White',
      availableForSale: true,
      quantityAvailable: 8,
      price: { amount: '89.99', currencyCode: 'USD' },
      compareAtPrice: { amount: '149.99', currencyCode: 'USD' },
      selectedOptions: [{ name: 'Color', value: 'White' }]
    }
  ],
  options: [
    { id: 'option1', name: 'Color', values: ['Black', 'White'] }
  ],
  priceRange: {
    minVariantPrice: { amount: '89.99', currencyCode: 'USD' },
    maxVariantPrice: { amount: '89.99', currencyCode: 'USD' }
  }
};

// Mock related products
const relatedProducts = [
  {
    id: '2',
    title: 'Phone Case Pro',
    handle: 'phone-case-pro',
    images: [{ id: '2', url: 'https://images.unsplash.com/photo-1601972599720-0000d3e1dd50?w=400', altText: 'Phone Case' }],
    variants: [{ id: 'v2', title: 'Default', availableForSale: true, price: { amount: '19.99', currencyCode: 'USD' } }],
    priceRange: { minVariantPrice: { amount: '19.99', currencyCode: 'USD' }, maxVariantPrice: { amount: '19.99', currencyCode: 'USD' } }
  }
];

export default function ProductDetail() {
  const { handle } = useParams();
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(mockProduct.variants[0]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      variantId: selectedVariant.id,
      productId: mockProduct.id,
      title: mockProduct.title,
      handle: mockProduct.handle,
      quantity,
      price: selectedVariant.price,
      image: mockProduct.images[0],
      variant: {
        id: selectedVariant.id,
        title: selectedVariant.title,
        availableForSale: selectedVariant.availableForSale,
      },
    });
  };

  const handleShare = () => {
    navigator.share?.({
      title: mockProduct.title,
      text: mockProduct.description,
      url: window.location.href,
    }).catch(() => {
      toast({
        title: "Link copied!",
        description: "Product link copied to clipboard.",
      });
    });
  };

  const discountPercentage = selectedVariant.compareAtPrice ? 
    Math.round(((parseFloat(selectedVariant.compareAtPrice.amount) - parseFloat(selectedVariant.price.amount)) / parseFloat(selectedVariant.compareAtPrice.amount)) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/products">Products</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{mockProduct.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-xl bg-muted">
              <img
                src={mockProduct.images[selectedImage]?.url}
                alt={mockProduct.images[selectedImage]?.altText}
                className="h-full w-full object-cover"
              />
            </div>
            
            <div className="flex gap-4 overflow-x-auto">
              {mockProduct.images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-brand-red' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.altText}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">(127 reviews)</span>
                </div>
                {discountPercentage > 0 && (
                  <Badge variant="destructive" className="bg-brand-red">
                    -{discountPercentage}% OFF
                  </Badge>
                )}
              </div>
              
              <h1 className="text-3xl font-heading font-bold text-foreground mb-4">
                {mockProduct.title}
              </h1>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-foreground">
                  {formatPrice(selectedVariant.price.amount, selectedVariant.price.currencyCode)}
                </span>
                {selectedVariant.compareAtPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(selectedVariant.compareAtPrice.amount, selectedVariant.compareAtPrice.currencyCode)}
                  </span>
                )}
              </div>
              
              <p className="text-muted-foreground">
                {mockProduct.description}
              </p>
            </div>

            {/* Color Options */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">Color</h3>
              <div className="flex gap-3">
                {mockProduct.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      selectedVariant.id === variant.id
                        ? 'border-brand-red bg-brand-red text-brand-red-foreground'
                        : 'border-input hover:border-brand-red'
                    }`}
                  >
                    {variant.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 p-0"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10 p-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  {selectedVariant.quantityAvailable} in stock
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  disabled={!selectedVariant.availableForSale}
                  className="flex-1"
                  variant="brand"
                  size="lg"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsLiked(!isLiked)}
                  className="px-4"
                >
                  <Heart className={`h-5 w-5 ${isLiked ? 'fill-brand-red text-brand-red' : ''}`} />
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleShare}
                  className="px-4"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Shield className="h-5 w-5 text-brand-red mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">Secure Payment</p>
              </div>
              <div className="text-center">
                <Truck className="h-5 w-5 text-brand-red mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">Free Shipping</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-5 w-5 text-brand-red mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">Easy Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-16">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews (127)</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <div 
              className="prose max-w-none text-foreground"
              dangerouslySetInnerHTML={{ __html: mockProduct.descriptionHtml }}
            />
          </TabsContent>
          
          <TabsContent value="specifications" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Technical Specs</h4>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Battery Life</dt>
                    <dd className="text-foreground">8+ hours</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Water Resistance</dt>
                    <dd className="text-foreground">IPX7</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Connectivity</dt>
                    <dd className="text-foreground">Bluetooth 5.2</dd>
                  </div>
                </dl>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">Reviews coming soon...</p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
            You Might Also Like
          </h2>
          <div className="product-grid">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}