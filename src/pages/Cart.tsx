import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CreditCard, Banknote } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { formatPrice, createCheckout } from '@/lib/shopify';
import { toast } from '@/hooks/use-toast';
 

// MSG91 default UI SDK global (no exposed methods)
declare global {
  interface Window { initSendOTP?: (config: any) => void; }
}

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, subtotal, isLoading } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');

  // Trigger MSG91 default Web SDK UI only for COD
  function triggerMSG91Widget(redirectUrl: string) {
    const configScript = document.createElement('script');
    configScript.type = 'text/javascript';
    configScript.text = `var configuration = {\n  widgetId: "356979703250363635333330",\n  tokenAuth: "470772TdHJv1nqR268d58339P1",\n  identifier: "",\n  exposeMethods: false,\n  success: (data) => {\n      console.log('success response', data);\n      window.location.href = ${JSON.stringify(redirectUrl)};\n  },\n  failure: (error) => {\n      console.log('failure reason', error);\n  }\n};`;
    document.body.appendChild(configScript);
    const sdkScript = document.createElement('script');
    sdkScript.type = 'text/javascript';
    sdkScript.src = 'https://verify.msg91.com/otp-provider.js';
    sdkScript.onload = () => { window.initSendOTP && (window as any).configuration && window.initSendOTP((window as any).configuration); };
    document.body.appendChild(sdkScript);
  }

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add some items to your cart before checking out.",
        variant: "destructive",
      });
      return;
    }

    setIsCheckingOut(true);
    
    try {
      // Create line items for Shopify checkout
      const lineItems = cart.map(item => ({
        variantId: item.variantId,
        quantity: item.quantity
      }));

      // Create checkout with Shopify
      const checkout = await createCheckout(lineItems);
      
      if (checkout && checkout.webUrl) {
        if (paymentMethod === 'cod') {
          triggerMSG91Widget(checkout.webUrl);
        } else {
          toast({
            title: "Redirecting to checkout",
            description: "Taking you to secure Shopify checkout...",
          });
          window.location.href = checkout.webUrl;
        }
      } else {
        throw new Error('Failed to create checkout URL');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast({
        title: "Checkout failed",
        description: error.message || "Failed to create checkout. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCheckingOut(false);
    }
  };

  // Let Shopify handle all pricing calculations (tax, shipping, etc.)
  // Only show subtotal from our cart, Shopify checkout will handle the rest
  const total = subtotal;

  // No custom SDK methods needed for default UI

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
              </div>
              <h1 className="text-2xl font-heading font-bold text-foreground mb-2">
                Your cart is empty
              </h1>
              <p className="text-muted-foreground mb-8">
                Looks like you haven't added any items to your cart yet.
              </p>
            </div>
            
            <div className="space-y-4">
              <Button variant="brand" size="lg" asChild className="w-full">
                <Link to="/products">
                  Start Shopping
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Continue browsing
                </Link>
              </Button>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground">
                Shopping Cart
              </h1>
              <p className="text-muted-foreground">
                {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>  
            
            <Button
              variant="outline"
              onClick={clearCart}
              className="text-destructive hover:text-destructive"
            >
              Clear Cart
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-4 p-6">
                      {/* Product Image */}
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        {item.image ? (
                          <img
                            src={item.image.url}
                            alt={item.image.altText || item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/products/${item.handle}`}
                          className="font-medium text-foreground hover:text-brand-red transition-colors line-clamp-2"
                        >
                          {item.title}
                        </Link>
                        
                        {item.variant.title !== 'Default' && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.variant.title}
                          </p>
                        )}
                        
                        <div className="flex items-center gap-3 mt-2">
                          <span className="font-semibold text-foreground">
                            {formatPrice(item.price.amount, item.price.currencyCode)}
                          </span>
                          
                          {!item.variant.availableForSale && (
                            <Badge variant="secondary">Out of Stock</Badge>
                          )}
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border rounded-lg">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-8 w-8 p-0"
                            disabled={isLoading}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-8 w-8 p-0"
                            disabled={isLoading}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                          disabled={isLoading}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">
                    Order Summary
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">
                        {formatPrice(subtotal.toString(), 'INR')}
                      </span>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between font-semibold text-lg">
                      <span className="text-foreground">Total</span>
                      <span className="text-foreground">
                        {formatPrice(total.toString(), 'INR')}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Final pricing including taxes and shipping will be calculated at checkout
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method Selection */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Payment Method</h3>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="online"
                        checked={paymentMethod === 'online'}
                        onChange={(e) => setPaymentMethod(e.target.value as 'online' | 'cod')}
                        className="h-4 w-4 text-brand-red focus:ring-brand-red"
                      />
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                      <div className="flex-1">
                        <div className="font-medium text-foreground">Online Payment</div>
                        <div className="text-sm text-muted-foreground">UPI, Net Banking, Cards</div>
                      </div>
                    </label>

                    <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={(e) => setPaymentMethod(e.target.value as 'online' | 'cod')}
                        className="h-4 w-4 text-brand-red focus:ring-brand-red"
                      />
                      <Banknote className="h-5 w-5 text-muted-foreground" />
                      <div className="flex-1">
                        <div className="font-medium text-foreground">Cash on Delivery</div>
                        <div className="text-sm text-muted-foreground">OTP verification required</div>
                      </div>
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Checkout Button */}
              <div className="space-y-3">
                <Button
                  onClick={handleCheckout}
                  disabled={isCheckingOut || isLoading}
                  variant="brand"
                  size="lg"
                  className="w-full"
                >
                  {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                </Button>
                
                <Button variant="ghost" asChild className="w-full">
                  <Link to="/products">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Continue Shopping
                  </Link>
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="text-center space-y-2 text-sm text-muted-foreground">
                <p>✓ Secure checkout</p>
                <p>✓ Free returns</p>
                <p>✓ Cash on delivery available</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

// No helpers needed for default UI flow