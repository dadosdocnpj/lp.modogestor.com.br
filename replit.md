# modoGESTOR Landing Page

## Overview

This is a high-conversion landing page for **modoGESTOR**, a financial ERP SaaS platform designed for MEI (individual micro-entrepreneurs) and SMEs (small and medium enterprises) in Brazil. The application automates cash flow management, bank reconciliation, and provides real-time profit visibility through DRE (income statement) reports. The landing page showcases the product's features, pricing, and integrates with Open Finance for bank connectivity.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS v4 with custom design tokens (Yellow #FACC15 as primary, Black/Slate for text)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for scroll-based animations and transitions
- **State Management**: TanStack React Query for server state
- **Typography**: Plus Jakarta Sans and Inter fonts

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Build Tool**: Vite for frontend, esbuild for server bundling
- **Development**: Hot module replacement via Vite middleware

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` - shared between client and server
- **Migration Tool**: Drizzle Kit for database schema management
- **Current Storage**: MemStorage implementation (in-memory) with interface ready for PostgreSQL

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/ui/  # shadcn/ui components
│   │   ├── pages/          # Page components (landing, not-found)
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   └── storage.ts    # Data access layer
├── shared/           # Shared types and schemas
│   └── schema.ts     # Drizzle schema definitions
└── attached_assets/  # Design specifications and content
```

### Design System
- **Primary Color**: Yellow (#FACC15 / Tailwind yellow-400)
- **Background**: White and Slate-50
- **Text**: Slate-900 (main), Slate-500 (muted)
- **Border Radius**: rounded-2xl (16px)
- **Component Style**: Modern bento grid layout with shadcn/ui new-york variant

## External Dependencies

### Core Dependencies
- **@tanstack/react-query**: Server state management and data fetching
- **drizzle-orm**: Type-safe ORM for PostgreSQL
- **drizzle-zod**: Zod schema generation from Drizzle schemas
- **express**: Web server framework
- **framer-motion**: Animation library for React

### UI Dependencies
- **@radix-ui/***: Accessible UI primitives (accordion, dialog, dropdown, etc.)
- **shadcn/ui**: Pre-built component library configured in `components.json`
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management
- **tailwindcss**: Utility-first CSS framework

### Database
- **PostgreSQL**: Primary database (requires DATABASE_URL environment variable)
- **connect-pg-simple**: PostgreSQL session store for Express

### Development Tools
- **Vite**: Frontend build tool with HMR
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds

### External Services (Planned)
- **Open Finance API**: Bank account connectivity (Brazilian Central Bank regulated)
- **Authentication**: Express-session based (infrastructure ready)