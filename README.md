# PocketFinds - Modern eCommerce Store

A fully-featured dropshipping eCommerce website built with React, Vite, TypeScript, and Tailwind CSS, designed to integrate seamlessly with Shopify's Storefront API.

## 🚀 Features

- **Modern Design**: Premium red-accented design with dark/light mode toggle
- **Shopify Integration**: Ready for Shopify Storefront API integration
- **Product Management**: Full product browsing, filtering, and search
- **Shopping Cart**: Persistent cart with quantity management
- **Responsive**: Mobile-first design optimized for all devices
- **SEO Ready**: Structured for search engine optimization

## 📋 Setup Instructions

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd pocketfinds
npm install
```

### 2. Configure Shopify API (When Ready)
The app currently runs with mock data. When you're ready to connect to Shopify:

1. **Install Shopify dependencies:**
```bash
npm install @apollo/client graphql rxjs
```

2. **Open `src/lib/shopify.ts` and replace the placeholder values:**

```typescript
// Replace these with your actual Shopify credentials
const SHOPIFY_STORE_DOMAIN = 'your-store-name.myshopify.com';
const SHOPIFY_STOREFRONT_TOKEN = 'your-storefront-access-token';
```

### 3. Get Your Shopify Credentials (When Connecting)

1. **Store Domain**: 
   - Format: `your-store-name.myshopify.com`
   - Found in your Shopify admin dashboard

2. **Storefront Access Token**:
   - Go to Shopify Admin → Apps → Manage private apps
   - Create a private app or use existing one
   - Enable Storefront API access
   - Copy the Storefront access token

### 4. Start Development
```bash
npm run dev
```

## 🛍️ What You Get

- **Homepage**: Hero section with featured products and collections
- **Product Pages**: Full product details with variants and reviews
- **Collection Pages**: Filtered product browsing
- **Shopping Cart**: Add, remove, and modify cart items
- **Checkout Flow**: Redirects to Shopify's secure checkout
- **Mobile Responsive**: Optimized for all screen sizes
- **Dark/Light Mode**: Theme switching capability

## 🔧 Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Shadcn/ui with custom variants
- **API**: Ready for Apollo Client/GraphQL (Shopify Storefront API)
- **State Management**: React Context for cart and theme

## 📱 Pages Included

- `/` - Homepage with hero and featured products
- `/products` - All products with filtering
- `/products/:handle` - Individual product detail pages
- `/collections/:handle` - Collection-specific product pages
- `/cart` - Shopping cart and checkout

## ⚡ Performance Features

- Lazy loading for images
- Optimized build with Vite
- Tree-shaking for minimal bundle size
- Responsive images with proper alt tags
- SEO-friendly meta tags and structured data

## 🎨 Design System

The app uses a comprehensive design system with:
- Brand colors (PocketFinds red theme)
- Typography scale
- Component variants
- Consistent spacing
- Smooth transitions and animations

## 🚢 Deployment

Deploy easily to Vercel, Netlify, or any static hosting:

```bash
npm run build
```

The built files will be in the `dist/` directory.

---

**Note**: This is a frontend-only implementation. All eCommerce functionality (payments, inventory, etc.) is handled by Shopify through their Storefront API and checkout process.