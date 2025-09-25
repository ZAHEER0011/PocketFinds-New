# Checkout Troubleshooting Guide

## Common Checkout Issues & Solutions

### 1. **Checkout Creation Fails**

#### Possible Causes:
- **Missing Storefront API Permissions**
- **Invalid Variant IDs**
- **Product not available for sale**
- **Incorrect API version**

#### Solutions:

**A. Check Storefront API Permissions:**
1. Go to Shopify Admin → Apps → Manage private apps
2. Click your private app
3. Ensure these permissions are enabled:
   - ✅ **Read and modify checkouts**
   - ✅ **Read products, variants and collections**
   - ✅ **Read product listings**

**B. Verify Variant IDs:**
- Check browser console for the exact variant IDs being sent
- Ensure they match the format: `gid://shopify/ProductVariant/XXXXXXXX`

**C. Check Product Availability:**
- Ensure products are published to "Online Store"
- Verify variants are available for sale
- Check inventory levels

### 2. **Pricing Issues**

#### Current Implementation:
- ✅ **Fixed**: Now uses Shopify's exact pricing
- ✅ **Fixed**: Removed manual GST/shipping calculations
- ✅ **Fixed**: Let Shopify handle all taxes and shipping

#### What Changed:
- **Before**: Added 18% GST + ₹99 shipping manually
- **After**: Shows only product subtotal, Shopify calculates final price

### 3. **Debug Steps**

#### Step 1: Check Console Logs
Look for these messages:
```
Creating checkout with items: [...]
Sending checkout mutation with input: [...]
Checkout creation response: [...]
```

#### Step 2: Common Error Messages

**"Checkout API error"**
- Check Shopify app permissions
- Verify API version compatibility

**"Failed to create checkout"**
- Check variant IDs format
- Ensure products are available

**"GraphQL error"**
- Check API token validity
- Verify store domain format

#### Step 3: Test Checkout Manually

Use GraphiQL to test checkout creation:
1. Go to: `https://your-store.myshopify.com/admin/api/graphiql`
2. Test this mutation:

```graphql
mutation {
  checkoutCreate(input: {
    lineItems: [{
      variantId: "gid://shopify/ProductVariant/YOUR_VARIANT_ID"
      quantity: 1
    }]
  }) {
    checkout {
      id
      webUrl
      totalPriceV2 {
        amount
        currencyCode
      }
    }
    checkoutUserErrors {
      field
      message
    }
  }
}
```

### 4. **Required Shopify Setup**

#### Private App Configuration:
1. **Storefront API Access**: ✅ Enabled
2. **Permissions Required**:
   - Read products, variants and collections
   - Read product listings  
   - Read and modify checkouts
   - Read customer tags (optional)

#### Product Configuration:
1. **Product Status**: Active
2. **Availability**: Published to Online Store
3. **Variants**: Available for sale
4. **Inventory**: In stock

### 5. **Environment Variables**

Ensure these are set in `.env.local`:
```env
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=shpat_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_SHOPIFY_API_VERSION=2024-10
```

### 6. **Testing Checklist**

- [ ] Products visible on website
- [ ] Can add products to cart
- [ ] Cart shows correct prices
- [ ] Console shows no errors during checkout
- [ ] Checkout redirects to Shopify
- [ ] Can complete purchase on Shopify checkout

### 7. **Still Having Issues?**

If checkout still fails:
1. Share the exact console error message
2. Check Network tab for failed API calls
3. Verify Shopify app permissions
4. Test with a simple single-product checkout first
