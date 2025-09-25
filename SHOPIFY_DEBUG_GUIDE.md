# Shopify Integration Debug Guide

## Common Issues and Solutions

### 1. Products Not Showing Up

#### Most Likely Causes:

**A. Products Not Published to Storefront**
- In Shopify Admin → Products → [Your Product]
- Check "Product availability" section
- Ensure "Online Store" is checked
- **This is the #1 reason products don't appear!**

**B. Storefront API Access Not Enabled**
- Go to Shopify Admin → Apps → Manage private apps
- Create a private app if you haven't
- Enable "Storefront API access"
- Generate Storefront access token

**C. Wrong API Version**
- Current code uses `2024-10`
- Try `2023-10` or `2024-01` if having issues
- Update in `.env.local`: `VITE_SHOPIFY_API_VERSION=2023-10`

**D. Environment Variables Not Loaded**
- Ensure `.env.local` exists in project root
- Restart development server after changes
- Variables must start with `VITE_`

### 2. Debug Steps

#### Step 1: Check Browser Console
1. Open browser dev tools (F12)
2. Look for console logs starting with "Shopify Configuration Check"
3. Check if domain and token are "SET" or "MISSING"

#### Step 2: Check Network Tab
1. Open Network tab in dev tools
2. Look for requests to `*.myshopify.com/api/*/graphql.json`
3. Check response status and content

#### Step 3: Test Direct API Call
Run the test script:
```bash
node src/test-shopify.js
```

### 3. Required .env.local Format

```env
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=shpat_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_SHOPIFY_API_VERSION=2024-10
```

### 4. Shopify Admin Checklist

#### Products:
- [ ] Product is created
- [ ] Product has at least one variant
- [ ] Product is published to "Online Store"
- [ ] Product status is "Active"

#### Storefront API:
- [ ] Private app created
- [ ] Storefront API access enabled
- [ ] Storefront access token generated
- [ ] Token has correct permissions

### 5. Quick Fixes

#### Fix 1: Republish Products
1. Go to Products in Shopify Admin
2. Select your product
3. In "Product availability" → uncheck "Online Store"
4. Save, then recheck "Online Store"
5. Save again

#### Fix 2: Regenerate Token
1. Go to Apps → Manage private apps
2. Click your app
3. Generate new Storefront access token
4. Update `.env.local`
5. Restart dev server

#### Fix 3: Try Different API Version
Update `.env.local`:
```env
VITE_SHOPIFY_API_VERSION=2023-10
```

### 6. Test Queries

#### Simple Test Query:
```graphql
query {
  shop {
    name
  }
  products(first: 5) {
    edges {
      node {
        id
        title
        handle
      }
    }
  }
}
```

#### Test in GraphiQL:
Visit: `https://your-store.myshopify.com/admin/api/graphiql`

### 7. Debug Components Added

- `ShopifyTest` component shows connection status
- Console logs in all fetch functions
- Error handling with detailed messages

### 8. Contact Support

If still having issues, check:
1. Shopify Partner Dashboard
2. Shopify Community Forums
3. Storefront API documentation

## Current Debug Status

The app now includes:
- ✅ Debug console logs
- ✅ Test component overlay
- ✅ Error handling
- ✅ API version flexibility
- ✅ Connection testing

Check the browser console and the test overlay for real-time debugging information!
