# BST Fingerspot Website - Setup Guide

## Installation Steps

1. Install dependencies:
```bash
npm install react-router-dom
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

Note: After running `npx tailwindcss init -p`, the tailwind.config.js and postcss.config.js files are already configured in this project.

## Dependencies Added
- react-router-dom: ^6.x - For routing
- tailwindcss: ^3.x - For styling (v3 for better compatibility)
- postcss & autoprefixer - For CSS processing

## Run Development Server
```bash
npm run dev
```

## Build for Production
```bash
npm run build
```

## Project Structure
```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── ServicesPreview.tsx
│   │   ├── Testimonials.tsx
│   │   └── Newsletter.tsx
│   ├── products/
│   │   ├── ProductGrid.tsx
│   │   ├── ProductCard.tsx
│   │   └── ProductFilter.tsx
│   ├── services/
│   │   ├── ServiceCard.tsx
│   │   └── ProcessTimeline.tsx
│   ├── about/
│   │   ├── CompanyIntro.tsx
│   │   ├── VisionMission.tsx
│   │   ├── Team.tsx
│   │   └── Timeline.tsx
│   └── contact/
│       ├── ContactForm.tsx
│       ├── ContactInfo.tsx
│       └── Map.tsx
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Products.tsx
│   ├── Services.tsx
│   └── Contact.tsx
├── data/
│   └── mockData.ts
├── App.tsx
└── main.tsx
```
