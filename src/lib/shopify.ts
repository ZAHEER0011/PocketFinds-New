// Shopify Configuration
// TODO: Add your Shopify credentials here when ready to connect
// Replace these with your actual Shopify store domain and Storefront API token
const SHOPIFY_STORE_DOMAIN = 'your-store-name.myshopify.com'; // Replace with your store domain
const SHOPIFY_STOREFRONT_TOKEN = 'your-storefront-access-token'; // Replace with your token

// Helper function to check if credentials are configured
export const isShopifyConfigured = () => {
  return SHOPIFY_STORE_DOMAIN !== 'your-store-name.myshopify.com' && 
         SHOPIFY_STOREFRONT_TOKEN !== 'your-storefront-access-token';
};

// Format price helper
export const formatPrice = (amount: string, currencyCode: string = 'USD') => {
  const price = parseFloat(amount);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(price);
};

// Extract product handle from URL
export const getProductHandle = (url: string) => {
  const parts = url.split('/');
  return parts[parts.length - 1];
};

// Shopify GraphQL client setup (to be implemented when connecting to Shopify)
export const createShopifyClient = () => {
  if (!isShopifyConfigured()) {
    console.warn('Shopify credentials not configured. Using mock data.');
    return null;
  }
  
  // When ready to connect to Shopify, install @apollo/client and graphql:
  // npm install @apollo/client graphql
  // Then implement the GraphQL client here
  
  return null;
};

// Mock data for development (remove when connecting to real Shopify store)
export const mockShopifyData = {
  isConfigured: isShopifyConfigured(),
  storeUrl: `https://${SHOPIFY_STORE_DOMAIN}`,
  message: isShopifyConfigured() 
    ? 'Shopify configured - ready to fetch real data!' 
    : 'Using mock data - configure Shopify credentials in src/lib/shopify.ts'
};