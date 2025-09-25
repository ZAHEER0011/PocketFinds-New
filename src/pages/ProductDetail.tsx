import { useState, useEffect } from 'react';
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
import { formatPrice, isShopifyConfigured, fetchProductByHandle, fetchAllProducts } from '@/lib/shopify';
import { toast } from '@/hooks/use-toast';

export default function ProductDetail() {
  const { handle } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<any | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!handle || !isShopifyConfigured()) {
        setProduct(null);
        setLoading(false);
        return;
      }

      try {
        const [productData, allProducts] = await Promise.all([
          fetchProductByHandle(handle),
          fetchAllProducts(4) // Get 4 products for related products
        ]);

        setProduct(productData);
        if (productData?.variants && productData.variants.length > 0) {
          setSelectedVariant(productData.variants[0]);
        }

        // Filter out current product from related products
        const related = allProducts.filter(p => p.handle !== handle).slice(0, 3);
        setRelatedProducts(related);
      } catch (err) {
        console.error('Shopify fetch error (ProductDetail):', err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [handle]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) {
      toast({
        title: "Error",
        description: "Please select a valid product option.",
        variant: "destructive",
      });
      return;
    }

    if (!selectedVariant.availableForSale) {
      toast({
        title: "Out of Stock",
        description: "This product is currently unavailable.",
        variant: "destructive",
      });
      return;
    }

    addToCart({
      variantId: selectedVariant.id,
      productId: product.id,
      title: product.title,
      handle: product.handle,
      quantity,
      price: selectedVariant.price,
      image: product.images?.[0] || null,
      variant: {
        id: selectedVariant.id,
        title: selectedVariant.title,
        availableForSale: selectedVariant.availableForSale,
      },
    });

    toast({
      title: "Added to cart!",
      description: `${quantity} ${product.title} added to your cart.`,
    });
  };

  const handleShare = () => {
    if (!product) return;
    
    navigator.share?.({
      title: product.title,
      text: product.description,
      url: window.location.href,
    }).catch(() => {
      toast({
        title: "Link copied!",
        description: "Product link copied to clipboard.",
      });
    });
  };

  const discountPercentage = selectedVariant?.compareAtPrice ? 
    Math.round(((parseFloat(selectedVariant.compareAtPrice.amount) - parseFloat(selectedVariant.price.amount)) / parseFloat(selectedVariant.compareAtPrice.amount)) * 100) : 0;

  const hasSpecifications = product?.tags && product.tags.some((tag: string) =>
    tag.toLowerCase().includes('spec') ||
    tag.toLowerCase().includes('feature') ||
    tag.toLowerCase().includes('tech')
  );

  const hasReviews = product?.tags && product.tags.some((tag: string) =>
    tag.toLowerCase().includes('review') ||
    tag.toLowerCase().includes('rating') ||
    tag.toLowerCase().includes('testimonial')
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading product...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Much more products are coming — this product will appear once added in Shopify admin.</p>
            <Button asChild className="mt-4">
              <Link to="/products">Browse All Products</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const productImages = product?.images || [];
  const productVariants = product?.variants || [];

  // Handle image loading with fallback
  const mainImage = productImages[selectedImage];
  const hasMultipleImages = productImages.length > 1;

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
                <BreadcrumbPage>{product.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-xl bg-muted">
              {mainImage ? (
                <img
                  src={mainImage.url}
                  alt={mainImage.altText || product.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = '/placeholder.svg';
                  }}
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-muted">
                  <div className="text-center text-muted-foreground">
                    <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No Image Available</p>
                  </div>
                </div>
              )}
            </div>

            {hasMultipleImages && (
              <div className="flex gap-4 overflow-x-auto">
                {productImages.map((image: any, index: number) => (
                  <button
                    key={image.url}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-brand-red' : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={image.altText || product.title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '/placeholder.svg';
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">(4.0)</span>
                </div>
                {discountPercentage > 0 && (
                  <Badge variant="destructive" className="bg-brand-red">
                    -{discountPercentage}% OFF
                  </Badge>
                )}
              </div>
              
              <h1 className="text-3xl font-heading font-bold text-foreground mb-4">
                {product.title}
              </h1>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-foreground">
                  {selectedVariant ? formatPrice(selectedVariant.price.amount, selectedVariant.price.currencyCode) : 'Price not available'}
                </span>
                {selectedVariant?.compareAtPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(selectedVariant.compareAtPrice.amount, selectedVariant.compareAtPrice.currencyCode)}
                  </span>
                )}
              </div>
              
              <p className="text-muted-foreground">
                {product.description}
              </p>
            </div>

            {/* Color/Variant Options - Only show if there are multiple variants with different titles */}
            {productVariants.length > 1 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  {productVariants.some(v => v.title.toLowerCase().includes('color') || 
                                            v.title.toLowerCase().includes('red') || 
                                            v.title.toLowerCase().includes('blue') || 
                                            v.title.toLowerCase().includes('green') ||
                                            v.title.toLowerCase().includes('black') ||
                                            v.title.toLowerCase().includes('white')) ? 'Color' : 'Options'}
                </h3>
                <div className="flex gap-3">
                  {productVariants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        selectedVariant?.id === variant.id
                          ? 'border-brand-red bg-brand-red text-brand-red-foreground'
                          : 'border-input hover:border-brand-red'
                      }`}
                    >
                      {variant.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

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
                  {selectedVariant?.quantityAvailable || 'In stock'}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  disabled={!selectedVariant?.availableForSale}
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
          <TabsList className={`grid w-full ${hasSpecifications && hasReviews ? 'grid-cols-3' : hasSpecifications || hasReviews ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <TabsTrigger value="description">Description</TabsTrigger>
            {hasSpecifications && <TabsTrigger value="specifications">Specifications</TabsTrigger>}
            {hasReviews && <TabsTrigger value="reviews">Reviews</TabsTrigger>}
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none text-foreground">
              {product.descriptionHtml ? (
                <div dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
              ) : (
                <p>{product.description}</p>
              )}
            </div>
          </TabsContent>

          {hasSpecifications && (
            <TabsContent value="specifications" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Product Specifications</h4>
                  <dl className="space-y-2">
                    {product.tags && product.tags.map((tag: string) => (
                      <div key={tag} className="flex justify-between">
                        <dt className="text-muted-foreground">{tag}</dt>
                        <dd className="text-foreground">✓ Available</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </TabsContent>
          )}

          {hasReviews && (
            <TabsContent value="reviews" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">4.0</div>
                    <div className="flex items-center justify-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">Based on customer reviews</div>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <p className="text-muted-foreground">Customer reviews will be displayed here once available.</p>
                </div>
              </div>
            </TabsContent>
          )}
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