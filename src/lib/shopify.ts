import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

// TODO: Add your Shopify credentials here
// Replace these with your actual Shopify store domain and Storefront API token
const SHOPIFY_STORE_DOMAIN = 'your-store-name.myshopify.com'; // Replace with your store domain
const SHOPIFY_STOREFRONT_TOKEN = 'your-storefront-access-token'; // Replace with your token

const httpLink = createHttpLink({
  uri: `https://${SHOPIFY_STORE_DOMAIN}/api/2023-10/graphql.json`,
});

const authLink = setContext((_, { headers }) => {
  return {
    headers: {
      ...headers,
      'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
      'Content-Type': 'application/json',
    }
  };
});

export const shopifyClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
});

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