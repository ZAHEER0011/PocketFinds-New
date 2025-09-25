// Simple Node.js test script to verify Shopify connection
// Run with: node src/test-shopify.js

const fetch = require('node-fetch');
const fs = require('fs');
const path = require('path');

// Read .env.local file
const envPath = path.join(__dirname, '..', '.env.local');
let envVars = {};

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
      envVars[key.trim()] = value.trim();
    }
  });
}

const SHOPIFY_STORE_DOMAIN = envVars.VITE_SHOPIFY_STORE_DOMAIN;
const SHOPIFY_STOREFRONT_TOKEN = envVars.VITE_SHOPIFY_STOREFRONT_TOKEN;
const SHOPIFY_API_VERSION = envVars.VITE_SHOPIFY_API_VERSION || '2024-10';

console.log('Testing Shopify Connection...');
console.log('Domain:', SHOPIFY_STORE_DOMAIN ? 'SET' : 'MISSING');
console.log('Token:', SHOPIFY_STOREFRONT_TOKEN ? 'SET' : 'MISSING');
console.log('API Version:', SHOPIFY_API_VERSION);

if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_TOKEN) {
  console.error('❌ Missing Shopify credentials in .env.local');
  process.exit(1);
}

const testQuery = `
  query {
    shop {
      name
      description
    }
    products(first: 5) {
      edges {
        node {
          id
          title
          handle
          description
        }
      }
    }
  }
`;

async function testShopifyConnection() {
  try {
    const url = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;
    console.log('Testing URL:', url);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query: testQuery }),
    });

    const result = await response.json();
    
    if (result.errors) {
      console.error('❌ GraphQL Errors:', JSON.stringify(result.errors, null, 2));
      return;
    }

    console.log('✅ Connection successful!');
    console.log('Shop Name:', result.data.shop.name);
    console.log('Products found:', result.data.products.edges.length);
    
    if (result.data.products.edges.length > 0) {
      console.log('\nProducts:');
      result.data.products.edges.forEach((edge, index) => {
        console.log(`${index + 1}. ${edge.node.title} (${edge.node.handle})`);
      });
    } else {
      console.log('⚠️  No products found in your Shopify store.');
    }

  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
}

testShopifyConnection();
