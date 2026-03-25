# Delivery Service Web App - Copilot Instructions

## Project Overview

Modern web app for a delivery service built with Next.js 14+, React 18+, TypeScript, and Tailwind CSS. Features modern CSS animations for engaging user interactions.

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3+
- **Animations**: CSS animations + Tailwind utilities
- **Package Manager**: npm

## Development

- **Dev Server**: `npm run dev` → http://localhost:3000
- **Build**: `npm run build`
- **Lint**: `npm run lint`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles and animations
├── components/           # Reusable React components
└── styles/              # Additional stylesheets
```

## Tailwind Configuration

- Custom animations configured in `tailwind.config.ts`
- Animation utilities: `animate-fade-in`, `animate-scale-up`, `animate-slide-in`
- Smooth transitions with optimized performance

## Features

- Responsive design (mobile-first approach)
- Smooth entrance animations on page load
- Interactive hover states
- Accessible components

## Next Steps

1. Add delivery order features (tracking, mapping, etc.)
2. Integrate backend API
3. Add authentication
4. Implement database integration
5. Deploy to production

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Docs](https://react.dev)
