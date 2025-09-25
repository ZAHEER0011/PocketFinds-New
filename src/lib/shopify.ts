// Shopify Storefront helper — uses Vite env variables
const SHOPIFY_STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || '';
const SHOPIFY_STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN || '';
// pin an API version here and update as necessary:
const SHOPIFY_API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2024-10';

export const isShopifyConfigured = () => {
  const isConfigured = Boolean(SHOPIFY_STORE_DOMAIN && SHOPIFY_STOREFRONT_TOKEN);
  console.log('Shopify Configuration Check:', {
    domain: SHOPIFY_STORE_DOMAIN ? 'SET' : 'MISSING',
    token: SHOPIFY_STOREFRONT_TOKEN ? 'SET' : 'MISSING',
    isConfigured
  });
  return isConfigured;
};

async function storefrontFetch(query: string, variables: Record<string, any> = {}) {
  if (!isShopifyConfigured()) {
    throw new Error('Shopify not configured (missing VITE_SHOPIFY_STORE_DOMAIN or VITE_SHOPIFY_STOREFRONT_TOKEN)');
  }
  const url = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json` ;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    // ensure client always gets live data:
    cache: 'no-store',
  });
  const json = await res.json();
  if (json.errors) {
    const e = new Error('Shopify GraphQL error: ' + JSON.stringify(json.errors));
    // attach details for easier debugging
    // @ts-ignore
    e['details'] = json.errors;
    throw e;
  }
  return json.data;
}

// Example helpers used in the app
export async function fetchAllProducts(first = 24) {
  console.log('Fetching products with limit:', first);
  
  // First, let's try a simple query to test the connection
  const SIMPLE_QUERY = `
    query {
      shop {
        name
      }
      products(first: ${first}) {
        edges {
          node {
            id
            title
            handle
          }
        }
      }
    }
  `;
  
  const FULL_QUERY = `
    query GetProducts($first: Int!) {
      products(first: $first) {
        edges {
          node {
            id
            title
            handle
            description
            vendor
            tags
            images(first: 5) {
              edges { 
                node { 
                  url 
                  altText 
                } 
              }
            }
            variants(first: 5) {
              edges { 
                node { 
                  id 
                  title
                  availableForSale 
                  price { 
                    amount 
                    currencyCode 
                  }
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                } 
              }
            }
            priceRange { 
              minVariantPrice { 
                amount 
                currencyCode 
              } 
              maxVariantPrice { 
                amount 
                currencyCode 
              } 
            }
          }
        }
      }
    }
  `;
  
  try {
    console.log('Testing simple query first...');
    const simpleData = await storefrontFetch(SIMPLE_QUERY, {});
    console.log('Simple query response:', simpleData);
    console.log('Shop name:', simpleData.shop?.name);
    console.log('Products edges:', simpleData.products?.edges);
    console.log('Products count:', simpleData.products?.edges?.length || 0);
    
    if (simpleData.products?.edges?.length === 0) {
      console.warn('❌ No products found in simple query.');
      console.warn('🔧 SOLUTION: In Shopify Admin → Products → [Your Product] → Product availability → Check "Online Store"');
      return [];
    }
    
    console.log('Simple query successful, trying full query...');
    const data = await storefrontFetch(FULL_QUERY, { first });
    console.log('Full query response:', data);
    
    const products = (data.products?.edges || []).map((e: any) => {
      const product = e.node;
      return {
        ...product,
        images: (product.images?.edges || []).map((img: any) => img.node),
        variants: (product.variants?.edges || []).map((variant: any) => variant.node)
      };
    });
    console.log('Processed products:', products);
    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

export async function fetchProductByHandle(handle: string) {
  const QUERY = `
    query GetProductByHandle($handle: String!) {
      productByHandle(handle: $handle) {
        id
        title
        handle
        description
        descriptionHtml
        vendor
        images(first: 12) { edges { node { url altText } } }
        variants(first: 20) { edges { node { id title sku availableForSale price { amount currencyCode } compareAtPrice { amount currencyCode } } } }
        priceRange { minVariantPrice { amount currencyCode } maxVariantPrice { amount currencyCode } }
      }
    }
  `;
  const data = await storefrontFetch(QUERY, { handle });
  const product = data.productByHandle;
  if (!product) return null;
  
  return {
    ...product,
    images: (product.images?.edges || []).map((img: any) => img.node),
    variants: (product.variants?.edges || []).map((variant: any) => variant.node)
  };
}

// Search products by text query using Storefront API
export async function searchProducts(queryText: string, first = 8) {
  const QUERY = `
    query SearchProducts($first: Int!, $query: String!) {
      products(first: $first, query: $query) {
        edges {
          node {
            id
            title
            handle
            images(first: 1) { edges { node { url altText } } }
            priceRange { minVariantPrice { amount currencyCode } }
          }
        }
      }
    }
  `;

  const data = await storefrontFetch(QUERY, { first, query: queryText });
  const edges = data.products?.edges || [];
  return edges.map((e: any) => {
    const p = e.node;
    return {
      id: p.id,
      title: p.title,
      handle: p.handle,
      image: (p.images?.edges?.[0]?.node) || null,
      price: p.priceRange?.minVariantPrice || null,
    };
  });
}

export async function fetchCollections(first = 20) {
  const QUERY = `
    query GetCollections($first: Int!) {
      collections(first: $first) {
        edges {
          node {
            id
            title
            handle
            description
            image { url altText }
          }
        }
      }
    }
  `;
  const data = await storefrontFetch(QUERY, { first });
  return (data.collections?.edges || []).map((e: any) => e.node);
}

export async function fetchProductsByCollectionHandle(handle: string, first = 48) {
  const QUERY = `
    query GetProductsByCollection($handle: String!, $first: Int!) {
      collectionByHandle(handle: $handle) {
        products(first: $first) {
          edges {
            node {
              id
              title
              handle
              description
              vendor
              tags
              images(first: 8) {
                edges { node { url altText } }
              }
              variants(first: 10) {
                edges { node { id title sku availableForSale price { amount currencyCode } compareAtPrice { amount currencyCode } } }
              }
              priceRange { minVariantPrice { amount currencyCode } maxVariantPrice { amount currencyCode } }
            }
          }
        }
      }
    }
  `;
  const data = await storefrontFetch(QUERY, { handle, first });
  return (data.collectionByHandle?.products?.edges || []).map((e: any) => {
    const product = e.node;
    return {
      ...product,
      images: (product.images?.edges || []).map((img: any) => img.node),
      variants: (product.variants?.edges || []).map((variant: any) => variant.node)
    };
  });
}

// Format price helper - defaults to INR
export const formatPrice = (amount: string, currencyCode: string = 'INR') => {
  const price = parseFloat(amount);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currencyCode,
  }).format(price);
};

// Extract product handle from URL
export const getProductHandle = (url: string) => {
  const parts = url.split('/');
  return parts[parts.length - 1];
};

// Create Shopify checkout using modern Cart API
export async function createCheckout(lineItems: Array<{variantId: string, quantity: number}>) {
  console.log('Creating checkout with items:', lineItems);
  
  if (!isShopifyConfigured()) {
    throw new Error('Shopify not configured. Please check your environment variables.');
  }
  
  // Use the modern cartCreate mutation instead of deprecated checkoutCreate
  const CART_CREATE_MUTATION = `
    mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart {
          id
          checkoutUrl
          totalQuantity
          cost {
            totalAmount {
              amount
              currencyCode
            }
            subtotalAmount {
              amount
              currencyCode
            }
          }
          lines(first: 250) {
            edges {
              node {
                id
                quantity
                merchandise {
                  ... on ProductVariant {
                    id
                    title
                    product {
                      title
                    }
                    price {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
          }
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const input = {
    lines: lineItems.map(item => ({
      merchandiseId: item.variantId,
      quantity: item.quantity
    }))
  };

  try {
    console.log('Sending cart create mutation with input:', input);
    const data = await storefrontFetch(CART_CREATE_MUTATION, { input });
    console.log('Cart creation response:', data);
    
    if (data.cartCreate?.userErrors?.length > 0) {
      const errors = data.cartCreate.userErrors;
      console.error('Cart creation user errors:', errors);
      throw new Error(errors[0].message);
    }
    
    if (!data.cartCreate?.cart) {
      throw new Error('Failed to create cart - no cart object returned');
    }
    
    // Return cart data in checkout format for compatibility
    const cart = data.cartCreate.cart;
    return {
      id: cart.id,
      webUrl: cart.checkoutUrl,
      totalPriceV2: cart.cost.totalAmount
    };
  } catch (error) {
    console.error('Error creating cart/checkout:', error);
    // Re-throw with more context
    if (error.message.includes('GraphQL')) {
      throw new Error('Cart API error. Please check your Shopify configuration.');
    }
    throw error;
  }
}