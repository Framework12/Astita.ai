# Astita.ai - Enterprise AI Platform Website

A premium, enterprise-grade website for Astita.ai built with React, TypeScript, Tailwind CSS, and Framer Motion.

[![Production Ready](https://img.shields.io/badge/production-ready-brightgreen.svg)](https://astita.ai)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)](https://tailwindcss.com/)

## Features

- **Modern Tech Stack**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion for smooth micro-interactions
- **Routing**: React Router for multi-page navigation
- **Responsive**: Mobile-first design with desktop optimization
- **Enterprise Design**: Premium UI with glass effects, gradients, and AI-inspired visuals

## Pages

1. **Home Page** (`/`) - Hero, features grid, integrations, security section, CTA
2. **Agent Studio** (`/agent-studio`) - Visual agent builder showcase
3. **Multi-Agent AI** (`/multi-agent`) - Multi-agent systems and guardrails
4. **Workflows** (`/workflows`) - Workflow automation features
5. **Data Integration** (`/data-integration`) - 300+ connectors showcase
6. **Monitoring** (`/monitoring`) - Observability and analytics
7. **Contact/Demo** (`/contact`) - Contact form and demo request

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── FeatureCard.tsx
│   └── IntegrationLogos.tsx
├── pages/              # Page components
│   ├── HomePage.tsx
│   ├── AgentStudioPage.tsx
│   ├── MultiAgentPage.tsx
│   ├── WorkflowsPage.tsx
│   ├── DataIntegrationPage.tsx
│   ├── MonitoringPage.tsx
│   └── ContactPage.tsx
├── App.tsx             # Main app with routing
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Design System

### Colors
- **Deep Indigo**: `#0F172A` - Primary dark color
- **Teal Accent**: `#00C2A8` - Primary accent color
- **Slate Gray**: `#64748B` - Secondary text color

### Typography
- **Headings**: Poppins (600-800 weight)
- **Body**: Inter (300-800 weight)

### Components
- Glass effect cards with backdrop blur
- Gradient shadows for depth
- Smooth hover animations
- Responsive grid layouts

## Customization

### Update Colors
Edit `tailwind.config.js` and `src/index.css` to change the color scheme.

### Add New Pages
1. Create a new component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/Navbar.tsx`

### Modify Content
All content is in the respective page components. Update text, images, and features directly in the JSX.

## Deployment

### Build
```bash
npm run build
```

The `dist/` folder will contain the production-ready files.

### Deploy to Vercel/Netlify
1. Connect your repository
2. Set build command: `npm run build`
3. Set output directory: `dist`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - Astita.ai

## Contact

For questions or support, contact: contact@astita.ai
