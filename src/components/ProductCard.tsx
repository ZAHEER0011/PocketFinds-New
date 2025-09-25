import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/shopify';
import { useWishlist } from '@/contexts/WishlistContext';
import { toast } from '@/hooks/use-toast';

interface ProductImage {
  id: string;
  url: string;
  altText?: string;
}

interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: {
    amount: string;
    currencyCode: string;
  };
  compareAtPrice?: {
    amount: string;
    currencyCode: string;
  };
}

interface Product {
  id: string;
  title: string;
  handle: string;
  description?: string;
  images: ProductImage[];
  variants: ProductVariant[];
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
    maxVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
}

interface ProductCardProps {
  product: Product;
  showQuickView?: boolean;
}

export default function ProductCard({ product, showQuickView = true }: ProductCardProps) {
  const { toggle, isInWishlist } = useWishlist();
  const isLiked = isInWishlist(product.id);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();

  const mainImage = product.images?.[0];
  const secondaryImage = product.images?.[1];
  const firstVariant = product.variants?.[0];
  
  // Check if any variant is available for sale
  const isAvailable = product.variants?.some(variant => variant.availableForSale) || false;
  
  const hasDiscount = firstVariant?.compareAtPrice && 
    parseFloat(firstVariant.compareAtPrice.amount) > parseFloat(firstVariant.price.amount);
  
  const discountPercentage = hasDiscount 
    ? Math.round(((parseFloat(firstVariant.compareAtPrice!.amount) - parseFloat(firstVariant.price.amount)) / parseFloat(firstVariant.compareAtPrice!.amount)) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!firstVariant?.availableForSale) {
      toast({
        title: "Out of Stock",
        description: "This product is currently unavailable.",
        variant: "destructive",
      });
      return;
    }

    addToCart({
      variantId: firstVariant.id,
      productId: product.id,
      title: product.title,
      handle: product.handle,
      quantity: 1,
      price: firstVariant.price,
      image: mainImage,
      variant: {
        id: firstVariant.id,
        title: firstVariant.title,
        availableForSale: firstVariant.availableForSale,
      },
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle({
      id: product.id,
      title: product.title,
      handle: product.handle,
      image: mainImage ? { url: mainImage.url, altText: mainImage.altText } : null,
      price: firstVariant?.price || { amount: product.priceRange.minVariantPrice.amount, currencyCode: product.priceRange.minVariantPrice.currencyCode },
    });
    toast({
      title: isLiked ? "Removed from wishlist" : "Added to wishlist",
      description: `${product.title} has been ${isLiked ? 'removed from' : 'added to'} your wishlist.`,
    });
  };

  return (
    <Card className="group relative overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      <Link to={`/products/${product.handle}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-muted/50 rounded-t-lg">
          {mainImage ? (
            <>
              <img
                src={mainImage.url}
                alt={mainImage.altText || product.title}
                className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-110 ${
                  secondaryImage ? 'group-hover:opacity-0' : ''
                } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(true)}
              />
              {secondaryImage && (
                <img
                  src={secondaryImage.url}
                  alt={secondaryImage.altText || product.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-110"
                />
              )}
            </>
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-muted">
              <div className="text-center text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No Image</p>
              </div>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {hasDiscount && (
              <Badge variant="destructive" className="bg-brand-red hover:bg-brand-red-dark">
                -{discountPercentage}%
              </Badge>
            )}
            {!isAvailable && (
              <Badge variant="secondary">
                Out of Stock
              </Badge>
            )}
          </div>

          {/* Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 bg-white/90 hover:bg-white shadow-sm"
              onClick={handleWishlist}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-brand-red text-brand-red' : 'text-muted-foreground'}`} />
              <span className="sr-only">Add to wishlist</span>
            </Button>
            
            {showQuickView && (
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 bg-white/90 hover:bg-white shadow-sm"
              >
                <Eye className="h-4 w-4 text-muted-foreground" />
                <span className="sr-only">Quick view</span>
              </Button>
            )}
          </div>

          {/* Quick Add Button */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <Button
              onClick={handleAddToCart}
              disabled={!firstVariant?.availableForSale}
              className="w-full bg-white/95 hover:bg-white text-primary hover:text-primary shadow-sm"
              size="sm"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              {firstVariant?.availableForSale ? 'Quick Add' : 'Out of Stock'}
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <CardContent className="p-4">
          <div className="space-y-2">
            <h3 className="font-medium text-foreground line-clamp-2 text-sm leading-relaxed group-hover:text-brand-red transition-colors">
              {product.title}
            </h3>
            
            {/* Rating */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/40'
                  }`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">(4.0)</span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">
                  {formatPrice(firstVariant?.price.amount || product.priceRange.minVariantPrice.amount, firstVariant?.price.currencyCode)}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(firstVariant.compareAtPrice!.amount, firstVariant.compareAtPrice!.currencyCode)}
                  </span>
                )}
              </div>
              
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 hover:bg-brand-red/10 hover:text-brand-red"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}