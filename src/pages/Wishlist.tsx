import { Link } from 'react-router-dom';
import { useWishlist } from '@/contexts/WishlistContext';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/shopify';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Wishlist() {
  const { items, remove } = useWishlist();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-heading font-bold">Your Wishlist</h1>
            <Button variant="brand-outline" asChild>
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">No items in wishlist yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((p) => (
                <div key={p.id} className="border rounded-lg overflow-hidden">
                  <Link to={`/products/${p.handle}`} className="block">
                    <div className="aspect-square bg-muted/50">
                      {p.image?.url ? (
                        <img src={p.image.url} alt={p.image.altText || p.title} className="w-full h-full object-cover" />
                      ) : null}
                    </div>
                    <div className="p-4">
                      <div className="font-medium mb-1">{p.title}</div>
                      {p.price && (
                        <div className="text-sm text-muted-foreground">{formatPrice(p.price.amount, p.price.currencyCode)}</div>
                      )}
                    </div>
                  </Link>
                  <div className="p-4 pt-0">
                    <Button variant="ghost" onClick={() => remove(p.id)} className="w-full">Remove</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}


