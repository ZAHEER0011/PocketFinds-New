import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { useParams } from 'react-router-dom';
import { isShopifyConfigured, fetchAllProducts, fetchProductsByCollectionHandle } from '@/lib/shopify';

export default function Products() {
  const { handle } = useParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      if (!isShopifyConfigured()) {
        setProducts([]);
        setLoading(false);
        return;
      }
      
      try {
        let productsData;
        if (handle && handle.toLowerCase() !== 'frontpage') {
          productsData = await fetchProductsByCollectionHandle(handle, 48);
        } else {
          // For frontpage or no handle, show all products
          productsData = await fetchAllProducts(48);
        }
        setProducts(productsData);
      } catch (err) {
        console.error('Shopify fetch error (Products):', err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [handle]);
  
  const getPageTitle = () => {
    if (handle) {
      // Filter out test collections and redirect frontpage to all products
      if (handle.toLowerCase() === 'frontpage') {
        return 'All Products';
      }
      return handle.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ');
    }
    return 'All Products';
  };

  const getBreadcrumb = () => {
    if (handle) {
      return (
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
              <BreadcrumbPage>{getPageTitle()}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      );
    }

    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Products</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          {getBreadcrumb()}
        </div>
        
        {/* Products Grid */}
        <ProductGrid title={getPageTitle()} showFilters={true} products={products} loading={loading} />
      </main>
      
      <Footer />
    </div>
  );
}