# MoonPup Meme Coin Website

## Overview

This is a full-stack React application for a meme coin project called "MoonPup" featuring a complete frontend website with modern technologies and engaging design. The project is built as a single-page application with multiple sections showcasing the meme coin's features, tokenomics, roadmap, and community engagement.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with custom meme coin theme
- **UI Components**: Radix UI primitives with shadcn/ui components
- **Animations**: Framer Motion for smooth transitions and interactive elements
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Development**: Hot module replacement via Vite integration
- **Static Files**: Served through Express with Vite middleware in development

### Data Storage Solutions
- **Database**: PostgreSQL (configured for production)
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Development Storage**: In-memory storage implementation for development
- **Database Provider**: Neon Database (serverless PostgreSQL)

### Authentication and Authorization Mechanisms
- **User Schema**: Basic user model with username/password fields
- **Session Management**: Prepared for PostgreSQL session storage with connect-pg-simple
- **Security**: UUIDs for user identification, password hashing ready

## Key Components

### Landing Page Sections
1. **Hero Section**: Animated mascot, countdown timer, call-to-action buttons
2. **About**: Project story and mission with humor and meme references
3. **Tokenomics**: Pie chart visualization of token distribution
4. **Roadmap**: 4-phase development plan with progress tracking
5. **Community**: Social media integration and meme gallery
6. **FAQ**: Accordion-style frequently asked questions
7. **Team**: Meet the development team with fun personas
8. **How to Buy**: Step-by-step purchase guide
9. **Merchandise & NFTs**: Preview of upcoming products
10. **Footer**: Links, resources, and additional information

### Custom Features
- **Countdown Timer**: Live countdown to token launch
- **Meme Gallery**: User-generated content showcase with voting
- **Copy-to-Clipboard**: Contract address and wallet integration
- **Responsive Design**: Mobile-first approach with glass morphism effects
- **Custom Fonts**: Press Start 2P (retro gaming), Comic Neue (playful), Inter (clean)

### UI Component System
- **Design System**: shadcn/ui with Radix UI primitives
- **Theme**: Dark mode with electric blue, cosmic purple, hot pink accents
- **Animations**: Hover effects, scroll reveals, floating elements
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

## Data Flow

### Client-Side Flow
1. **Initial Load**: React app boots up with routing configuration
2. **Component Rendering**: Page sections render with staggered animations
3. **User Interactions**: Smooth scrolling navigation, interactive elements
4. **State Updates**: Local state for UI interactions, React Query for data

### Server Communication
1. **API Requests**: RESTful endpoints prefixed with `/api`
2. **Error Handling**: Centralized error boundary with user-friendly messages
3. **Logging**: Request/response logging with performance metrics
4. **Static Assets**: Optimized serving of images and fonts

### Development Workflow
1. **Hot Reloading**: Instant updates during development
2. **Type Safety**: Full TypeScript coverage across frontend/backend
3. **Build Process**: Vite bundling with ESBuild for production

## External Dependencies

### Core Libraries
- **React Ecosystem**: React 18, React DOM, React Query
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Animations**: Framer Motion for micro-interactions
- **UI Components**: Radix UI suite for accessible primitives
- **Development**: Vite, ESBuild, TypeScript

### Database & Storage
- **Drizzle ORM**: Type-safe database operations
- **Neon Database**: Serverless PostgreSQL provider
- **Session Storage**: PostgreSQL-based session management

### Utilities
- **Date Handling**: date-fns for time calculations
- **Class Management**: clsx and tailwind-merge for conditional styling
- **Validation**: Zod for schema validation with Drizzle integration
- **Icons**: Lucide React for consistent iconography

### Fonts & Assets
- **Google Fonts**: Press Start 2P, Comic Neue, Inter
- **Images**: Unsplash for placeholder content
- **Emojis**: Native emoji support for meme elements

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with Express backend
- **Hot Module Replacement**: Real-time code updates
- **Error Overlay**: Runtime error modal for debugging
- **Replit Integration**: Cartographer plugin for Replit environment

### Production Build
- **Frontend**: Vite build process generates optimized static assets
- **Backend**: ESBuild bundles Express server for Node.js deployment
- **Database**: Drizzle migrations for schema management
- **Environment**: Environment variables for database connections

### Database Management
- **Migrations**: Drizzle Kit for schema migrations
- **Connection**: Environment-based database URL configuration
- **Development**: In-memory storage fallback for rapid prototyping

The application is designed as a modern, engaging meme coin website that balances humor with professionalism, featuring comprehensive information presentation, community interaction features, and a smooth user experience across all devices.