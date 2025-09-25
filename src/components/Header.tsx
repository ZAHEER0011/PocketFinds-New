import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, Heart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useCart } from '@/contexts/CartContext';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { formatPrice, searchProducts } from '@/lib/shopify';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'All Products', href: '/products' },
  // { name: 'Lifestyle', href: '/collections/lifestyle' },
  // { name: 'Home & Garden', href: '/collections/home-garden' },
  // { name: 'Tech Gadgets', href: '/collections/tech-gadgets' },
  // { name: 'Deals', href: '/collections/deals' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Array<any>>([]);
  const [loading, setLoading] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const navigate = useNavigate();
  const desktopSearchRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchRef = useRef<HTMLDivElement | null>(null);
  const { itemCount } = useCart();

  // Debounced search
  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const handle = setTimeout(async () => {
      try {
        const data = await searchProducts(query.trim(), 8);
        setResults(data);
      } catch (e) {
        console.error('Search error', e);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(handle);
  }, [query]);

  // Close dropdown on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        desktopSearchRef.current && !desktopSearchRef.current.contains(target) &&
        mobileSearchRef.current && !mobileSearchRef.current.contains(target)
      ) {
        setOpenDropdown(false);
      }
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  function onSelect(handle: string) {
    setOpenDropdown(false);
    setShowMobileSearch(false);
    setQuery('');
    navigate(`/products/${handle}`);
  }

  function onSubmitSearch() {
    if (results && results.length > 0) {
      onSelect(results[0].handle);
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src="/logo.png" 
                alt="PocketFinds Logo" 
                className="w-48 object-contain dark:brightness-0 dark:invert transition-all duration-200"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center mx-14 space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-brand-red transition-smooth"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden lg:flex items-center flex-1 max-w-sm mx-8" ref={desktopSearchRef}>
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={query}
                onChange={(e) => { setQuery(e.target.value); setOpenDropdown(true); }}
                onFocus={() => setOpenDropdown(true)}
                onKeyDown={(e) => { if (e.key === 'Enter') onSubmitSearch(); }}
                className="w-full pl-10 pr-4 h-9 bg-muted/50 border-0 focus-visible:ring-1 focus-visible:ring-brand-red"
              />
              {openDropdown && (
                <div className="absolute mt-2 w-full rounded-md border bg-popover text-popover-foreground shadow-md z-50 max-h-96 overflow-auto">
                  {loading ? (
                    <div className="p-3 text-sm text-muted-foreground">Searching…</div>
                  ) : results.length === 0 && query.trim().length >= 2 ? (
                    <div className="p-3 text-sm text-muted-foreground">No products found</div>
                  ) : (
                    <ul className="divide-y">
                      {results.map((p) => (
                        <li key={p.id} className="flex items-center gap-3 p-2 hover:bg-accent cursor-pointer" onMouseDown={() => onSelect(p.handle)}>
                          {p.image?.url ? (
                            <img src={p.image.url} alt={p.image?.altText || p.title} className="h-10 w-10 rounded object-cover" />
                          ) : (
                            <div className="h-10 w-10 rounded bg-muted" />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="truncate text-sm font-medium">{p.title}</div>
                            {p.price && (
                              <div className="text-xs text-muted-foreground">{formatPrice(p.price.amount, p.price.currencyCode)}</div>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Wishlist navigates to wishlist page */}
            <Link to="/wishlist">
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex h-9 w-9"
              >
                <Heart className="h-4 w-4" />
                <span className="sr-only">Wishlist</span>
              </Button>
            </Link>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Cart */}
            <Link to="/cart">
              <Button variant="ghost" size="sm" className="relative h-9 w-9">
                <ShoppingBag className="h-4 w-4" />
                {itemCount > 0 && (
                  <Badge 
                    variant="default"
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-brand-red hover:bg-brand-red-dark"
                  >
                    {itemCount > 99 ? '99+' : itemCount}
                  </Badge>
                )}
                <span className="sr-only">Shopping cart</span>
              </Button>
            </Link>

            {/* Mobile menu button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="md:hidden h-9 w-9"
                >
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Open main menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-80">
                <div className="flex flex-col space-y-4 mt-8">
                  {/* Mobile Search */}
                  <div className="relative" ref={mobileSearchRef}>
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search products..."
                      value={query}
                      onChange={(e) => { setQuery(e.target.value); setOpenDropdown(true); }}
                      onFocus={() => setOpenDropdown(true)}
                      onKeyDown={(e) => { if (e.key === 'Enter') { onSubmitSearch(); setMobileMenuOpen(false); } }}
                      className="w-full pl-10 pr-4"
                    />
                    {openDropdown && (
                      <div className="absolute mt-2 w-full rounded-md border bg-popover text-popover-foreground shadow-md z-50 max-h-96 overflow-auto">
                        {loading ? (
                          <div className="p-3 text-sm text-muted-foreground">Searching…</div>
                        ) : results.length === 0 && query.trim().length >= 2 ? (
                          <div className="p-3 text-sm text-muted-foreground">No products found</div>
                        ) : (
                          <ul className="divide-y">
                            {results.map((p) => (
                              <li key={p.id} className="flex items-center gap-3 p-2 hover:bg-accent cursor-pointer" onMouseDown={() => { onSelect(p.handle); setMobileMenuOpen(false); }}>
                                {p.image?.url ? (
                                  <img src={p.image.url} alt={p.image?.altText || p.title} className="h-10 w-10 rounded object-cover" />
                                ) : (
                                  <div className="h-10 w-10 rounded bg-muted" />
                                )}
                                <div className="flex-1 min-w-0">
                                  <div className="truncate text-sm font-medium">{p.title}</div>
                                  {p.price && (
                                    <div className="text-xs text-muted-foreground">{formatPrice(p.price.amount, p.price.currencyCode)}</div>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex flex-col space-y-2">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="block px-3 py-2 text-base font-medium text-foreground hover:bg-accent rounded-md transition-smooth"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      to="/wishlist"
                      className="block px-3 py-2 text-base font-medium text-foreground hover:bg-accent rounded-md transition-smooth"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Wishlist
                    </Link>
                  </nav>

                  {/* Mobile Actions */}
                  <div className="border-t pt-4 space-y-2"></div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}