import { ArrowRight, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const trustBadges = [
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: 'Free delivery on orders over $50',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '30-day hassle-free returns',
  },
  {
    icon: Shield,
    title: 'Cash on Delivery',
    description: 'Pay when you receive',
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-brand-red/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl" />
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between py-12 lg:py-20 gap-12">
          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            <div className="mb-6">
              <Badge 
                variant="outline"
                className="mb-4 border-brand-red text-brand-red hover:bg-brand-red/10"
              >
                🔥 New Arrivals Daily
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight">
                Discover{' '}
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  Pocket-Sized
                </span>{' '}
                Deals Daily
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0">
                Your one-stop destination for lifestyle essentials, smart home solutions, 
                and innovative gadgets. Quality products, unbeatable prices.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button 
                size="xl"
                variant="hero"
                className="group"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="xl"
                variant="brand-outline"
              >
                Explore Categories
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Products</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-foreground">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 relative max-w-lg mx-auto">
            <div className="relative">
              {/* Main product showcase */}
              <div className="relative z-10 bg-gradient-card rounded-3xl p-8 shadow-2xl">
                <div className="aspect-square bg-muted/50 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-hero rounded-2xl mx-auto mb-4 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">📱</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Featured Product</h3>
                    <p className="text-sm text-muted-foreground">Smart Home Gadget</p>
                    <div className="flex items-center justify-center gap-2 mt-4">
                      <span className="text-lg font-bold text-brand-red">$29.99</span>
                      <Badge variant="secondary" className="text-xs">-40%</Badge>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-brand-red text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                Hot Deal!
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="border-t border-border/50 pt-8 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center justify-center md:justify-start gap-3 p-4 rounded-lg hover:bg-muted/50 transition-smooth">
                <div className="p-2 bg-brand-red/10 rounded-lg">
                  <badge.icon className="h-5 w-5 text-brand-red" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-foreground">{badge.title}</h4>
                  <p className="text-sm text-muted-foreground">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}