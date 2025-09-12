# Overview

Auralo is an AI-powered HUD (Heads-Up Display) for Web3 that provides real-time market sentiment, token launches, smart alerts, and AI insights in a unified interface. The application is built as a full-stack TypeScript application with a React frontend and Express backend, designed to help Web3 users stay ahead of market movements without switching between multiple tabs or applications.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: Custom component library built on Radix UI primitives with shadcn/ui design system
- **Styling**: Tailwind CSS with custom neumorphic design patterns and Chakra Petch font
- **Animations**: Framer Motion for smooth transitions and scroll-triggered animations
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Build System**: esbuild for production bundling, tsx for development
- **Development**: Vite middleware integration for hot module replacement
- **API Structure**: RESTful API with `/api` prefix, structured route registration system
- **Error Handling**: Centralized error middleware with structured error responses

## Data Storage
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle with type-safe schema definitions and migrations
- **Connection**: Neon Database serverless PostgreSQL adapter
- **Schema**: User management system with username/password authentication
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development
- **Session Management**: PostgreSQL session store with connect-pg-simple

## Authentication & Authorization
- **Strategy**: Username/password based authentication
- **Session Storage**: PostgreSQL-backed sessions
- **Schema Validation**: Zod schemas for user input validation
- **Type Safety**: Full TypeScript integration from database to frontend

## Development & Deployment
- **Monorepo Structure**: Shared types and schemas between client and server
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Hot Reload**: Vite development server with Express middleware integration
- **Production Build**: Static file serving with optimized client bundle
- **Environment**: Replit-optimized with development tooling integration

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migrations and schema management

## UI & Design
- **Radix UI**: Comprehensive primitive component library for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Framer Motion**: Production-ready motion library for React animations
- **Lucide React**: Feather-inspired icon library

## Development Tools
- **Vite**: Fast build tool with HMR and development server
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Performance-focused form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library

## External Fonts
- **Google Fonts**: Chakra Petch font family for monospace design aesthetic

## Hosting & Runtime
- **Replit**: Development and hosting platform with integrated tooling
- **Node.js**: JavaScript runtime for server-side execution