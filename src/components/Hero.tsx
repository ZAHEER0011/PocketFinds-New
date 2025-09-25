import { ArrowRight, Shield, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const trustBadges = [
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: 'Free delivery on eligible orders',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '14-day hassle-free returns',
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
              Pocket-Sized Deals, <br />
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                Big Navratri
                </span>{' '}
                Savings
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0">
              Shop festive essentials, lifestyle must-haves, and smart gadgets this Navratri. Quality picks, unbeatable offers.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button size="xl" variant="hero" className="group" asChild>
                <Link to="/products">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="xl" variant="brand-outline" asChild>
                <Link to="/collections/tech-gadgets">Festive Offers</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-foreground text-center">Fresh Launch</div>
                <div className="text-sm text-muted-foreground text-center">New store</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-foreground text-center">Festive Sale</div>
                <div className="text-sm text-muted-foreground text-center">Big savings</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-foreground text-center">Shop Easy</div>
                <div className="text-sm text-muted-foreground text-center">Secure buy</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 relative max-w-xl mx-auto">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl bg-gradient-card ring-1 ring-border">
              {/* Decorative ribbons */}
              <div className="pointer-events-none absolute -top-12 -left-12 w-56 h-56 bg-gradient-to-br from-brand-red/30 to-orange-400/30 rounded-full blur-2xl" />
              <div className="pointer-events-none absolute -bottom-12 -right-12 w-72 h-72 bg-gradient-to-tr from-pink-500/25 to-yellow-400/25 rounded-full blur-2xl" />
              <div className="pointer-events-none absolute -top-2 right-8 rotate-12 w-40 h-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-brand-red rounded-full shadow-sm" />
              <div className="pointer-events-none absolute bottom-8 -left-4 -rotate-12 w-44 h-2 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 rounded-full shadow-sm" />

              {/* Festive badge */}
              <div className="absolute top-4 right-4 bg-brand-red text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md z-20">
                Navratri Specials
              </div>

              {/* Image wrapper with padding and matching radius */}
              <div className="p-4 sm:p-6">
                <div className="rounded-3xl overflow-hidden bg-white/5">
                  <img
                    src="/navratri-special.png"
                    alt="Navratri Special"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* Confetti dots */}
              <div className="pointer-events-none absolute inset-0">
                <span className="absolute top-10 left-10 w-2 h-2 bg-yellow-400 rounded-full" />
                <span className="absolute top-16 left-24 w-1.5 h-1.5 bg-pink-500 rounded-full" />
                <span className="absolute top-24 right-16 w-2 h-2 bg-orange-500 rounded-full" />
                <span className="absolute bottom-16 right-12 w-1.5 h-1.5 bg-violet-500 rounded-full" />
                <span className="absolute bottom-12 left-16 w-2 h-2 bg-green-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="border-t border-border/50 pt-8 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center justify-start md:justify-start gap-3 p-4 rounded-lg hover:bg-muted/50 transition-smooth">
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