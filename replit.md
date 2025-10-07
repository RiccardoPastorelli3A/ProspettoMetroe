# ProspettoMetro - Educational Hours Calculator

## Overview

ProspettoMetro is a specialized educational administration tool designed for Italian schools to calculate anticipated teaching hours based on class distribution. The application allows school administrators to input professor names and class counts (standard, first-year, and fifth-year classes), then automatically calculates the total anticipated hours using predefined multipliers (5x for standard classes, 1x for first and fifth-year classes). The system provides both real-time calculation and persistent storage with a print-friendly view for administrative documentation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using Vite as the build tool

**Routing**: Wouter (lightweight client-side routing)
- Single-page application with `/` home route and 404 handling
- No server-side rendering; fully client-rendered SPA

**UI Component System**: Shadcn UI with Radix UI primitives
- Design philosophy: Material Design 3 influenced with educational/administrative refinements
- Theme: "New York" style with customized color palette for professional educational context
- Light/dark mode support with localStorage persistence
- Italian-optimized typography using Inter (primary) and Outfit (headings) fonts

**State Management**:
- TanStack Query (React Query) v5 for server state and API caching
- React Hook Form with Zod validation for form state
- Local component state for UI interactions (theme toggle, print view)

**Styling Approach**:
- Tailwind CSS with custom configuration for educational context
- CSS variables for theming (HSL color space)
- Custom utility classes for elevation effects (`hover-elevate`, `active-elevate-2`)
- Responsive design with mobile-first breakpoints

### Backend Architecture

**Runtime**: Node.js with Express.js server

**API Design**: REST-style endpoints with JSON responses
- `GET /api/prospetti` - Retrieve all saved calculations
- `POST /api/prospetti` - Save new calculation with validation

**Request Handling**:
- Express middleware for JSON/URL-encoded body parsing
- Custom logging middleware for API request tracking
- Centralized error handling with status code normalization

**Development vs Production**:
- Development: Vite dev server integrated via middleware mode with HMR
- Production: Static file serving from built assets

### Data Storage

**Database**: PostgreSQL via Neon serverless

**ORM**: Drizzle ORM with Zod schema validation
- Schema-first approach with TypeScript inference
- Single table design: `prospetti` with columns for professor name, class counts, and calculated hours
- Validation handled at both schema level (Drizzle-Zod) and application level

**Connection Handling**:
- Neon serverless driver with WebSocket support for serverless environments
- Connection pooling via @neondatabase/serverless Pool
- Environment-based configuration (DATABASE_URL required)

**Data Model**:
```
prospetti table:
- id (serial, primary key)
- nome_prof (text, professor name)
- classi_standard/prime/quinte (integer, class counts)
- ore_standard/prime/quinte (integer, calculated hours)
- ore_totali (integer, total calculated hours)
```

### Authentication & Authorization

**Current State**: No authentication implemented
- Application is open-access
- No user management or session handling
- Suitable for trusted internal administrative use

**Security Considerations**:
- Input validation via Zod schemas prevents malicious data
- CORS not explicitly configured (same-origin policy applies)
- Database queries use parameterized statements (Drizzle ORM)

### Calculation Logic

**Business Rules** (client-side implementation):
- Standard classes: multiplier of 5
- First-year classes: multiplier of 1  
- Fifth-year classes: multiplier of 1
- Total hours = sum of all calculated hours

**Validation Rules**:
- Professor name: minimum 1 character, required
- All class counts: non-negative integers
- Calculations performed in-memory before storage

## External Dependencies

### Third-Party UI Libraries

**Radix UI**: Headless component primitives (v1.x-2.x)
- Accordion, AlertDialog, Avatar, Checkbox, Dialog, Dropdown, Select, Tabs, Toast, Tooltip, and 20+ other components
- Accessibility-first with ARIA compliance
- No styling opinions, fully customizable

**Lucide React**: Icon library for UI elements
- Used for Calculator, Clock, Printer, GraduationCap, Database, and theme toggle icons

**Embla Carousel**: Carousel/slider functionality (if needed for future features)

### Form & Data Libraries

**React Hook Form**: Form state management with performance optimization

**Zod**: Schema validation and TypeScript type inference
- Shared validation schemas between client and server
- Integration with Drizzle ORM via `drizzle-zod`

**TanStack Query**: Server state management
- Query invalidation on mutations
- Optimistic updates disabled (explicit refetch on success)
- Infinite stale time (manual refetch control)

### Database & Backend Services

**Neon Database**: Serverless PostgreSQL hosting
- WebSocket-based connection protocol
- Environment variable configuration (DATABASE_URL)
- Automatic connection pooling

**Drizzle ORM**: TypeScript ORM
- Migration system (`drizzle-kit` for schema pushes)
- Type-safe query builder
- Schema introspection for type generation

### Build & Development Tools

**Vite**: Frontend build tool and dev server
- React plugin for Fast Refresh
- Path aliases for clean imports (@/, @shared/, @assets/)
- Custom Replit plugins for development (runtime error overlay, cartographer, dev banner)

**TypeScript**: Static typing throughout codebase
- Shared types between client/server via workspace structure
- Strict mode enabled for maximum type safety

**PostCSS & Autoprefixer**: CSS processing for browser compatibility

### Utility Libraries

**clsx & tailwind-merge**: Conditional className composition

**class-variance-authority (CVA)**: Component variant system for Shadcn UI

**date-fns**: Date manipulation (imported but usage not evident in current codebase)

**wouter**: Lightweight routing library (2KB alternative to React Router)

### Google Fonts Integration

**Fonts Loaded**:
- Inter: weights 400, 500, 600, 700 (primary UI font)
- Outfit: weights 600, 700 (headings)
- Optimized for Italian diacritics and educational content readability