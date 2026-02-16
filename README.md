# Made With Love Co. - Handmade Gifting Website

A beautiful 3-page React website for a handmade gifting brand with an elegant Indian boutique aesthetic.

## Features

- 3 pages: Home, Shop, Contact
- React Router navigation
- Mobile-friendly responsive design
- WhatsApp integration for orders
- Brand colors: Maroon (#5b1f1a), Olive Green (#6b7b4b), Beige (#f5efe6)

## Setup

1. Install dependencies:
```bash
npm install react-router-dom
```

2. Add placeholder images to the `public` folder:
   - `logo.png` - Brand logo
   - `magazine.jpg` - Custom magazine product
   - `flowers.jpg` - Pipe cleaner flowers product
   - `hamper.jpg` - Gift hamper product

3. Update WhatsApp number:
   - Replace `91XXXXXXXXXX` with your actual WhatsApp number in:
     - `src/pages/Shop.jsx`
     - `src/pages/Contact.jsx`

4. Run the development server:
```bash
npm run dev
```

## Pages

### Home
- Hero section with "Find the Perfect Gift" CTA
- Our Story section
- What We Offer section
- Special offer banner (10% off above ₹1500)

### Shop
- 3 product cards in grid layout
- WhatsApp order integration
- Products: Custom Magazine, Pipe Cleaner Flowers, Gift Hamper

### Contact
- WhatsApp contact button
- Instagram handle display
- Response time information

## Customization

- Update brand colors in component styles
- Replace placeholder images with actual product photos
- Modify product prices and descriptions in `Shop.jsx`
- Update Instagram handle in `Contact.jsx` and footer

## Deployment

Ready to deploy on Vercel, Netlify, or any static hosting platform.

```bash
npm run build
```
