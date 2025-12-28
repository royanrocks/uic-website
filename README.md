# Utrecht IT Consulting - Modern Website

A modern, responsive website for Utrecht IT Consulting built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Clean, professional design inspired by leading tech companies
- 🚀 **Performance**: Built with Next.js for optimal performance and SEO
- 📱 **Responsive**: Fully responsive design that works on all devices
- ✨ **Animations**: Smooth animations powered by Framer Motion
- 🤖 **AI Integration**: Prominent showcase of AskDiana AI offering
- 🎯 **SEO Optimized**: Proper metadata and semantic HTML

## Sections

1. **Hero Section**: Eye-catching landing with animated background
2. **Services**: Comprehensive IT services showcase
3. **AskDiana AI**: Dedicated section for AI-powered business intelligence
4. **About**: Company mission, values, and why choose UIC
5. **Partners**: Trusted technology partners
6. **Contact**: Contact form and global office locations
7. **Footer**: Quick links and company information

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd UIC/uic-website
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### Build

Create a production build:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Project Structure

```
uic-website/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main page
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation bar
│   ├── Hero.tsx        # Hero section
│   ├── Services.tsx    # Services section
│   ├── AskDiana.tsx    # AskDiana AI section
│   ├── About.tsx       # About section
│   ├── Partners.tsx    # Partners section
│   ├── Contact.tsx     # Contact section
│   └── Footer.tsx      # Footer
└── public/             # Static assets
```

## Customization

### Colors

Edit the color scheme in `app/globals.css`:

```css
:root {
  --primary: #2563eb;
  --secondary: #7c3aed;
  --accent: #f59e0b;
}
```

### Content

- Update company information in respective component files
- Modify services in `components/Services.tsx`
- Update contact information in `components/Contact.tsx`

## Deployment

The website can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any Node.js hosting platform

For Vercel deployment:

```bash
npm install -g vercel
vercel
```

## License

Copyright © 2025 Utrecht IT Consulting
