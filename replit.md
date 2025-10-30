# FoodBridge - Food Waste Management Platform

## Overview

FoodBridge is a web application that connects food donors (restaurants, hostels, households, events) with NGOs to reduce food waste and fight hunger. The platform enables donors to quickly report surplus food availability, while nearby NGOs receive notifications to collect and distribute the food to people in need.

**Core Purpose**: Bridge the gap between food waste and hunger by facilitating efficient coordination between donors and nonprofit organizations.

**Key Functionality**:
- Donors can post available food donations with details (type, quantity, location, availability window)
- NGOs can browse available donations in their area and coordinate collection
- User role-based dashboards (donor vs NGO workflows)
- Location-based matching with map visualization
- Donation tracking and history

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool

**UI Component System**: 
- shadcn/ui components built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Material Design principles adapted for social impact (inspired by DoorDash logistics, charity: water trust-building, Airbnb community connection)

**State Management**:
- TanStack Query (React Query) for server state management
- No global client state library - relies on React Query's caching and React's built-in state

**Routing**: Wouter for lightweight client-side routing

**Key Design Patterns**:
- Role-based UI rendering (donor vs NGO views)
- Responsive design with mobile-first approach
- Component composition using Radix UI's slot pattern
- Form validation with React Hook Form and Zod schemas

### Backend Architecture

**Runtime**: Node.js with Express.js server

**API Pattern**: RESTful API endpoints under `/api` prefix

**Authentication**: 
- Replit's OpenID Connect (OIDC) authentication
- Passport.js strategy for OAuth flow
- Session-based authentication using express-session
- User sessions stored in PostgreSQL via connect-pg-simple

**Data Access Layer**:
- Storage interface pattern (`IStorage`) for abstraction
- `DatabaseStorage` implementation using Drizzle ORM
- Repository-like methods for each entity (users, donations, NGO profiles)

**Key Architectural Decisions**:
- Separation of concerns: routes.ts handles HTTP layer, storage.ts handles data persistence
- Type-safe database queries using Drizzle ORM
- Shared schema definitions between client and server via `@shared` module
- Session persistence in database for scalability

### Data Storage

**Database**: PostgreSQL (via Neon serverless)

**ORM**: Drizzle ORM with type-safe query builders

**Schema Design**:

1. **Users Table**: Core authentication entity
   - Integrated with Replit Auth (OIDC)
   - `userType` field differentiates donors from NGOs
   - Stores profile information (name, email, phone, avatar)

2. **Donations Table**: Food donation records
   - Links to donor user
   - Contains food details (type, quantity, description)
   - Location fields (address, city, coordinates)
   - Availability time window
   - Status tracking (available, collected, expired)
   - Optional collector reference for tracking

3. **NGO Profiles Table**: Extended information for NGO users
   - Organization details (name, registration number)
   - Service area and coverage information
   - Operating hours
   - Links to parent user record

4. **Sessions Table**: Authentication session storage
   - Required for Replit Auth integration
   - Stores serialized session data with expiration

**Migration Strategy**: Drizzle Kit for schema migrations, config in `drizzle.config.ts`

### External Dependencies

**Authentication Provider**:
- **Replit Auth (OIDC)**: Primary authentication mechanism
- Uses OpenID Connect discovery protocol
- Configured via environment variables (`ISSUER_URL`, `REPL_ID`, `SESSION_SECRET`)

**Database Service**:
- **Neon Serverless PostgreSQL**: Cloud-hosted PostgreSQL database
- WebSocket-based connection pooling (`@neondatabase/serverless`)
- Connection string via `DATABASE_URL` environment variable

**Mapping Integration**:
- **Leaflet**: Open-source mapping library for displaying donation locations
- CDN-hosted marker icons and stylesheets
- Planned for location-based filtering and visualization

**UI Component Libraries**:
- **Radix UI**: Headless component primitives (20+ components)
- Provides accessible, unstyled components for dialogs, dropdowns, tooltips, etc.
- All components themed via Tailwind CSS custom properties

**Development Tools**:
- **Replit-specific plugins**: Vite plugins for runtime error overlay, dev banner, and cartographer
- TypeScript for type safety across the entire stack
- ESBuild for production server bundling

**Design Assets**:
- Google Fonts: Inter/Roboto for typography
- Custom generated hero images stored in `attached_assets/generated_images/`

**Form Validation**:
- **Zod**: Schema validation library
- Shared schemas between client and server
- `@hookform/resolvers` for React Hook Form integration

**Future Integrations** (noted in project idea document):
- Real-time notifications system (not yet implemented)
- Google Maps API for enhanced location features
- AI-based food expiry prediction (planned)
- Analytics dashboard for impact metrics (planned)