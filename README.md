# BST Fingerspot - Corporate Website

A modern, professional corporate website for Biometrik Sentral Teknologi (BST) Fingerspot, specializing in biometric solutions including attendance systems, fingerprint devices, face recognition, and access control.

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework

## Features

- ✅ Modern, clean corporate design
- ✅ Fully responsive (mobile-first approach)
- ✅ Professional blue color palette
- ✅ Smooth animations and transitions
- ✅ Component-based architecture
- ✅ Type-safe with TypeScript
- ✅ SEO-friendly structure
- ✅ Fast performance with Vite

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky navigation with mobile menu
│   │   ├── Footer.tsx          # Footer with company info and links
│   │   └── Layout.tsx          # Main layout wrapper
│   └── home/
│       ├── Hero.tsx            # Hero section with CTA
│       ├── Stats.tsx           # Animated statistics
│       ├── FeaturedProducts.tsx # Product showcase
│       ├── ServicesPreview.tsx  # Services overview
│       ├── Testimonials.tsx     # Client testimonials
│       └── Newsletter.tsx       # Newsletter subscription
├── pages/
│   ├── Home.tsx               # Home page composition
│   ├── About.tsx              # Company info, team, timeline
│   ├── Products.tsx           # Product catalog with filtering
│   ├── Services.tsx           # Services with process timeline
│   └── Contact.tsx            # Contact form and info
├── data/
│   └── mockData.ts            # Placeholder data
├── App.tsx                    # Router configuration
├── main.tsx                   # App entry point
└── index.css                  # Tailwind directives and custom styles
```

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Install additional required packages:**
```bash
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
```

The Tailwind configuration files (`tailwind.config.js` and `postcss.config.js`) are already included.

## Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Architecture Explanation

### Component Structure

**Layout Components:**
- `Layout.tsx` - Wraps all pages with Navbar and Footer
- `Navbar.tsx` - Responsive navigation with mobile hamburger menu
- `Footer.tsx` - Company information, quick links, and social media

**Page Components:**
Each page is composed of smaller, reusable components for better maintainability.

**Data Layer:**
- `mockData.ts` - Centralized data management for easy updates
- Ready for backend integration (replace mock data with API calls)

### Styling Approach

**Tailwind CSS:**
- Utility-first approach for rapid development
- Custom color palette defined in `tailwind.config.js`
- Reusable component classes in `index.css`
- Responsive breakpoints: `sm`, `md`, `lg`, `xl`

**Custom Classes:**
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.card` - Card component with shadow and hover effects
- `.section-title` - Consistent section headings
- `.section-subtitle` - Section descriptions

### Routing

React Router DOM v6 with nested routes:
- `/` - Home page
- `/about` - About page
- `/products` - Products catalog
- `/services` - Services overview
- `/contact` - Contact form

### Color Palette

**Primary Blue:**
- 50-900 shades defined in Tailwind config
- Main brand color: `primary-600` (#2563eb)
- Hover states: `primary-700`
- Light backgrounds: `primary-50`

**Supporting Colors:**
- White backgrounds
- Gray text and borders
- Subtle shadows for depth

### Responsive Design

**Breakpoints:**
- Mobile: < 768px (default)
- Tablet: 768px - 1024px (md)
- Desktop: > 1024px (lg)

**Mobile-First:**
All components are designed mobile-first, then enhanced for larger screens.

## Pages Overview

### Home Page
- Hero section with strong CTA
- Animated statistics (500+ clients, 2000+ devices)
- Featured products grid
- Services preview
- Client testimonials
- Newsletter subscription

### Products Page
- Product grid with category filtering
- Product cards with images and specs
- "Get Quote" CTA buttons
- Responsive layout

### Services Page
- Service cards with icons
- Process timeline (5 steps)
- Booking CTA section

### About Page
- Company introduction
- Vision & mission cards
- Team member profiles
- Company timeline/milestones

### Contact Page
- Contact form with validation
- Company contact information
- WhatsApp CTA button
- Map placeholder (ready for integration)

## Customization

### Update Company Information
Edit `src/data/mockData.ts` to update:
- Products
- Services
- Testimonials
- Team members
- Statistics

### Change Colors
Edit `tailwind.config.js` to modify the color palette.

### Add New Pages
1. Create page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation link in `src/components/layout/Navbar.tsx`

## Backend Integration

The project is structured for easy backend integration:

1. **Replace mock data** with API calls
2. **Add state management** (Context API, Redux, or Zustand)
3. **Implement form submissions** to backend endpoints
4. **Add authentication** if needed
5. **Connect to CMS** for content management

## Performance Optimizations

- Lazy loading for images
- Code splitting with React Router
- Optimized build with Vite
- Minimal bundle size with tree-shaking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Product detail pages
- [ ] Product comparison feature
- [ ] Blog section
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Admin dashboard
- [ ] Backend API integration
- [ ] Payment gateway integration
- [ ] Live chat support

## License

Proprietary - BST Fingerspot

## Contact

For questions or support, contact: info@bstfingerspot.com
