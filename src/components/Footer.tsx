import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const footerLinks = {
  shop: [
    { name: 'All Products', href: '/products' },
    { name: 'Lifestyle', href: '/collections/lifestyle' },
    { name: 'Home & Garden', href: '/collections/home-garden' },
    { name: 'Tech Gadgets', href: '/collections/tech-gadgets' },
    { name: 'Sale Items', href: '/collections/sale' },
  ],
  support: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Shipping Info', href: '/shipping' },
    { name: 'Returns', href: '/returns' },
    { name: 'Size Guide', href: '/size-guide' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Affiliate Program', href: '/affiliate' },
    { name: 'Blog', href: '/blog' },
  ],
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand & Newsletter */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <Link to="/" className="flex items-center space-x-2">
                  <div className="h-8 w-8 rounded-lg bg-gradient-hero flex items-center justify-center">
                    <span className="text-sm font-bold text-white">PF</span>
                  </div>
                  <span className="font-heading text-xl font-bold text-foreground">
                    PocketFinds
                  </span>
                </Link>
                <p className="mt-4 text-sm text-muted-foreground max-w-md">
                  Your trusted destination for curated lifestyle products, innovative gadgets, 
                  and home essentials. Quality guaranteed, prices unmatched.
                </p>
              </div>

              {/* Newsletter */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Stay Updated</h4>
                <p className="text-sm text-muted-foreground">
                  Subscribe to get special offers, early access to sales, and new product alerts.
                </p>
                <div className="flex gap-2 max-w-sm">
                  <Input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1"
                  />
                  <Button variant="brand" size="sm">
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span className="text-muted-foreground">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-brand-red" />
                  <span className="text-muted-foreground">support@pocketfinds.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-brand-red" />
                  <span className="text-muted-foreground">San Francisco, CA</span>
                </div>
              </div>
            </div>

            {/* Shop Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Shop</h4>
              <ul className="space-y-3">
                {footerLinks.shop.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-brand-red transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-brand-red transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-brand-red transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 PocketFinds. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Follow us:</span>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="sm"
                  asChild
                  className="h-8 w-8 p-0 hover:bg-brand-red/10 hover:text-brand-red"
                >
                  <a href={social.href} aria-label={social.name}>
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">We accept:</span>
            <div className="flex items-center gap-1">
              <div className="px-2 py-1 bg-background rounded text-xs font-medium border">
                VISA
              </div>
              <div className="px-2 py-1 bg-background rounded text-xs font-medium border">
                MC
              </div>
              <div className="px-2 py-1 bg-background rounded text-xs font-medium border">
                COD
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}