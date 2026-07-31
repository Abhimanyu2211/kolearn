# replit.md

## Overview

This is a business management platform called "Koristu" built with a modern full-stack architecture. The application serves as a comprehensive business management solution that helps companies streamline operations, manage customers, track inventory, and automate workflows. It's designed to save businesses time and increase profitability through unified platform management.

## System Architecture

The application follows a monorepo structure with clear separation between client and server code:

- **Frontend**: React-based single-page application with TypeScript
- **Backend**: Express.js REST API server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Deployment**: Replit-native deployment with autoscale configuration
- **Build System**: Vite for frontend bundling, esbuild for server bundling

## Key Components

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: Radix UI primitives with custom shadcn/ui components
- **Styling**: Tailwind CSS with custom design tokens
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Server**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Database Provider**: Neon serverless PostgreSQL
- **API Design**: RESTful endpoints for business operations
- **Validation**: Zod schemas shared between client and server

### Database Schema
The application manages four main entities:
- **Users**: Authentication and user management
- **Leads**: Customer lead tracking and management
- **Contact Requests**: General inquiry management
- **Call Bookings**: Scheduled consultation management

Each entity includes proper timestamps, validation, and relationships for comprehensive business data management.

## Data Flow

1. **User Interactions**: Frontend forms collect business data (leads, contacts, bookings)
2. **API Communication**: TanStack Query manages HTTP requests to Express endpoints
3. **Validation Layer**: Zod schemas validate data on both client and server
4. **Database Operations**: Drizzle ORM handles type-safe database queries
5. **Response Handling**: Consistent error handling and success feedback

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management
- **react-hook-form**: Form management and validation
- **zod**: Runtime type validation

### UI Dependencies
- **@radix-ui/***: Accessible UI component primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management

### Development Dependencies
- **vite**: Frontend build tool and dev server
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production

## Deployment Strategy

The application is configured for Replit's native deployment:

- **Development**: `npm run dev` starts both frontend and backend concurrently
- **Build Process**: Vite builds the frontend, esbuild bundles the server
- **Production**: `npm run start` serves the bundled application
- **Port Configuration**: Server runs on port 5000, exposed externally on port 80
- **Autoscale**: Configured for automatic scaling based on demand

The deployment includes:
- PostgreSQL 16 module for database functionality
- Node.js 20 runtime environment
- Automatic static file serving for the built frontend
- Environment variable management for database connections

## Changelog

```
Changelog:
- June 23, 2025. Initial setup
- June 23, 2025. Updated all branding from "Koristu" to "Koristu One" throughout application
- June 23, 2025. Modified pricing cards to show "Call for Pricing" instead of dollar amounts
- June 23, 2025. Fixed hero section background to be pure white
- June 23, 2025. Complete website transformation into world-class SaaS platform:
  * Redesigned hero with "autopilot" messaging and transformation focus
  * Created department-based features page with problem→solution format
  * Built "How It Works" page with 3-step transformation process
  * Built "Results" page with interactive ROI calculator
  * Enhanced "Book a Call" page with strategy session positioning
  * Streamlined navigation to focus on buyer journey
  * Applied first-principles thinking throughout with specific benefits
  * Implemented intelligent, bold, emotionally resonant copywriting
- January 11, 2025. Complete removal of free trial messaging:
  * Removed all "free trial" and "FREE" references from entire application
  * Updated all CTAs to "Schedule Consultation" instead of "Start Free Trial"
  * Modified API endpoints from /api/trial to /api/consultation
  * Updated messaging to emphasize paid services and consultation-first approach
  * Added "Call Required" overlay to all pricing cards consistently
  * Updated book-call page to focus on business consultation vs free strategy calls
  * Ensured all messaging clarifies services are customized and priced based on needs
- January 11, 2025. Enhanced automation capabilities and created comprehensive industries page:
  * Enhanced hero and features sections with intelligent automation messaging
  * Created new AutomationShowcase component highlighting 24/7 customer communications
  * Added AI-powered workflow automation throughout the application
  * Built comprehensive Industries page with 8 major industry solutions
  * Researched ERP Next capabilities to create authentic industry use cases
  * Added detailed pain points, solutions, and benefits for each industry
  * Integrated industries page into navigation menu and routing
  * Maintained consultation-first approach with industry-specific CTAs
  * Emphasized intelligent automation without revealing underlying technology
- January 11, 2025. Complete features page overhaul and individual industry pages:
  * Completely rebuilt features page with 8 core ERP modules based on ERP Next research
  * Added detailed use cases, benefits, and ROI metrics for each module
  * Created comprehensive individual industry pages (Manufacturing, Retail, Healthcare)
  * Implemented dropdown navigation structure for industries with parent-child relationships
  * Added SEO optimization throughout with proper meta descriptions and structured content
  * Enhanced all content with search engine and AI engine optimization
  * Included real-world business challenges and solutions for each industry
  * Added intelligent automation features highlighting AI-powered insights
  * Maintained consultation-first approach with industry-specific CTAs throughout
- January 12, 2025. Comprehensive industry pages completion and missing page fixes:
  * Enhanced Education, Construction & Engineering, and Professional Services pages with comprehensive content
  * Added detailed challenges, solutions, features, and ROI metrics for each industry
  * Created specialized industry types and sector-specific use cases
  * Fixed missing /industries/food page by creating comprehensive Food & Beverage industry page
  * Created /industries/distribution page for Distribution & Logistics sector
  * Updated navigation menu to include all industry pages
  * Fixed layout issues on industries main page with improved mobile responsiveness
  * Changed from 3-column to 2-column grid layout for better mobile display
  * Added proper button stacking and container alignment
  * Ensured all 20 pages are fully functional with proper routing and navigation
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
Company Location: India-based company
Target Market: Indian businesses and global enterprises
Currency Display: Show both USD and INR (₹85 per USD)
```