# Cozy Critters - Handmade Crochet E-Commerce Store

A beautiful, modern e-commerce website for selling handmade crochet animals, built with Next.js 14, React, Tailwind CSS, and Stripe.

## Features

✨ **Modern Design**
- Responsive, mobile-first design
- Beautiful gradient backgrounds and animations
- Card-based product layouts
- Sticky navigation header

🛒 **E-Commerce Functionality**
- Product catalog with categories
- Individual product detail pages
- Shopping cart with quantity management
- Secure checkout with Stripe

💳 **Stripe Integration**
- Secure payment processing
- Checkout session management
- Success/cancel page handling
- Shipping address collection

🎨 **User Experience**
- State management with Zustand
- Smooth transitions and hover effects
- Loading states and user feedback
- SEO-friendly structure

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Stripe account (get free test keys at https://stripe.com)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   
   Create a `.env.local` file in the root directory:
   ```bash
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
   STRIPE_SECRET_KEY=sk_test_your_key_here
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

   Get your Stripe keys from: https://dashboard.stripe.com/test/apikeys

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   
   Navigate to http://localhost:3000

## Project Structure

```
cozycritters/
├── app/                      # Next.js App Router pages
│   ├── api/
│   │   └── checkout/        # Stripe checkout API endpoint
│   ├── products/            # Product listing and detail pages
│   ├── cart/                # Shopping cart page
│   ├── success/             # Order success page
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── layout.tsx           # Root layout with Header/Footer
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Site footer
│   ├── Hero.tsx             # Homepage hero section
│   ├── Features.tsx         # Features section
│   ├── ProductGrid.tsx      # Product grid layout
│   └── ProductCard.tsx      # Individual product card
├── lib/                     # Utilities and data
│   ├── products.ts          # Product data and helpers
│   └── store.ts             # Zustand cart state management
└── public/                  # Static assets
```

## Customization

### Adding Products

Edit `lib/products.ts` to add or modify products:

```typescript
{
  id: '9',
  name: 'Your Critter Name',
  description: 'Description here',
  price: 2999,  // Price in cents
  image: 'https://your-image-url.com/image.jpg',
  category: 'Category Name',
  stripePriceId: 'price_your_stripe_price_id'
}
```

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: '#FF8BA7',    // Main pink color
  secondary: '#FFD4E0',  // Light pink
  accent: '#FFF0F5',     // Very light pink
  dark: '#2D3748',       // Dark text
}
```

### Updating Images

Replace the Unsplash URLs in `lib/products.ts` with your own product images. Make sure to add any new image domains to `next.config.js`:

```javascript
images: {
  domains: ['your-image-host.com'],
}
```

## Stripe Setup

1. Create products and prices in your Stripe Dashboard
2. Copy the Price IDs to your products in `lib/products.ts`
3. Update the `stripePriceId` field for each product
4. Test with Stripe test cards: https://stripe.com/docs/testing

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your environment variables in Vercel project settings
4. Deploy!

### Environment Variables for Production

Remember to set these in your hosting platform:
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (live key)
- `STRIPE_SECRET_KEY` (live key)
- `NEXT_PUBLIC_BASE_URL` (your production URL)

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Payments:** Stripe
- **Image Optimization:** Next.js Image
- **Icons:** Heroicons (via SVG)

## License

This project is open source and available for personal and commercial use.

## Support

For questions or custom development, please visit the contact page or reach out at hello@cozycritters.com

---

Made with 🧶 and ❤️
