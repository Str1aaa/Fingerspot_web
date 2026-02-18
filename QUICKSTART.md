# Quick Start Guide

## Prerequisites
- Node.js (v18 or higher)
- npm or yarn

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Install React Router
```bash
npm install react-router-dom
```

### 3. Install Tailwind CSS
```bash
npm install -D tailwindcss@3 postcss autoprefixer
```

Note: Tailwind config files are already created and configured (`tailwind.config.js` and `postcss.config.js`)

## Run Development Server

```bash
npm run dev
```

Visit: http://localhost:5173

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## Preview Production Build

```bash
npm run preview
```

## Project Features

✅ 5 Complete Pages:
- Home (Hero, Stats, Products, Services, Testimonials, Newsletter)
- About (Company info, Vision/Mission, Team, Timeline)
- Products (Filterable product catalog)
- Services (Service cards, Process timeline)
- Contact (Form, Contact info, WhatsApp CTA)

✅ Responsive Design:
- Mobile-first approach
- Hamburger menu for mobile
- Optimized for all screen sizes

✅ Modern UI:
- Professional blue color scheme
- Smooth animations
- Card-based layouts
- Hover effects

## Customization

### Update Content
Edit `src/data/mockData.ts` to change:
- Products
- Services
- Testimonials
- Team members
- Statistics

### Change Colors
Edit `tailwind.config.js` primary color values

### Add Pages
1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navbar in `src/components/layout/Navbar.tsx`

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Clear Cache
```bash
rm -rf node_modules
npm install
```

### Build Errors
Make sure all dependencies are installed:
```bash
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
```

## Next Steps

1. Replace placeholder images with real product photos
2. Update company information in mockData.ts
3. Add real contact details
4. Integrate with backend API
5. Add Google Maps to contact page
6. Set up form submission endpoint
7. Add analytics (Google Analytics, etc.)
8. Deploy to hosting (Vercel, Netlify, etc.)

## Support

For issues or questions, refer to:
- README.md for detailed documentation
- SETUP.md for project structure
