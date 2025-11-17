# Job Portal Application

## Overview

This is a full-stack job portal application that allows users to browse job listings and submit applications. The platform displays job opportunities with detailed information (responsibilities, requirements, benefits) and provides an integrated application form with resume upload functionality. Built with a modern React frontend and Express backend, it follows a system-based design approach inspired by professional recruiting platforms like LinkedIn Jobs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Single-page application (SPA) using wouter for client-side routing

**UI Component Strategy**
- shadcn/ui component library (New York style variant) for consistent, accessible UI primitives
- Radix UI primitives as the foundation for all interactive components
- Tailwind CSS for utility-first styling with custom design tokens
- Component composition pattern with separate presentational and container components

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- React Hook Form with Zod validation for form state and validation
- Local component state for UI-specific concerns (file uploads, form submissions)

**Routing Structure**
- `/` - Job listings page displaying all available positions
- `/job/:id` - Individual job detail page with application form
- 404 fallback for undefined routes

**Design System**
- Custom Tailwind configuration with HSL-based color tokens for theme flexibility
- Elevation system using opacity-based shadows (elevate-1, elevate-2 classes)
- Typography hierarchy using system fonts with defined spacing primitives (4, 6, 8, 12 Tailwind units)
- Responsive container strategy (max-w-4xl for content, max-w-2xl for forms)

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the HTTP server
- Middleware-based request processing pipeline
- Custom logging middleware for API request monitoring

**API Design**
- RESTful API endpoints under `/api` prefix
- Multipart form data handling for file uploads via multer
- File upload restrictions: 5MB limit, PDF/DOC/DOCX formats only
- JSON request/response format with error handling

**File Storage**
- Local filesystem storage for uploaded resumes in `server/uploads` directory
- Unique filename generation using timestamp and random suffix to prevent conflicts
- File type validation at middleware level before processing

**Data Storage**
- Drizzle ORM for database operations with PostgreSQL dialect
- Schema-first approach with Zod integration for runtime validation
- In-memory storage fallback (MemStorage) for development without database
- IStorage interface abstraction allows swapping storage implementations

**Development Environment**
- Vite middleware integration for development with HMR
- Replit-specific plugins for error overlay and development banner
- Production build outputs static frontend to `dist/public`, server bundle to `dist`

### Database Schema

**Tables**

1. **users** - User authentication (currently unused in UI, prepared for future auth)
   - id: UUID primary key
   - username: unique text field
   - password: text field

2. **job_applications** - Submitted job applications
   - id: UUID primary key
   - name: applicant's full name
   - email: applicant's email address
   - phone: applicant's phone number
   - resumeFilename: original filename of uploaded resume
   - resumePath: server filesystem path to stored resume
   - submittedAt: timestamp, auto-set on creation

**Schema Validation**
- Drizzle-zod integration generates Zod schemas from database schema
- Insert schemas omit auto-generated fields (id, submittedAt)
- Type safety between database operations and API handlers

### External Dependencies

**UI Component Libraries**
- @radix-ui/* - Complete set of accessible UI primitives (accordion, dialog, dropdown, select, etc.)
- lucide-react - Icon library for consistent iconography
- cmdk - Command palette component
- vaul - Drawer component library
- embla-carousel-react - Carousel functionality
- react-day-picker - Date picker component
- input-otp - OTP input component

**Data & Forms**
- @tanstack/react-query - Server state management and caching
- react-hook-form - Form state management with validation
- @hookform/resolvers - Integration between react-hook-form and Zod
- zod - Schema validation library
- drizzle-zod - Automatic Zod schema generation from Drizzle schemas

**Database & ORM**
- drizzle-orm - TypeScript ORM for database operations
- drizzle-kit - CLI tools for migrations and schema management
- @neondatabase/serverless - Neon PostgreSQL serverless driver

**Backend Utilities**
- multer - Multipart form data parsing for file uploads
- connect-pg-simple - PostgreSQL session store (prepared for future session management)
- express - Web server framework

**Styling & UI**
- tailwindcss - Utility-first CSS framework
- tailwind-merge & clsx - Utility for conditional class merging
- class-variance-authority - Component variant management
- date-fns - Date formatting and manipulation

**Development Tools**
- vite - Build tool and dev server
- @vitejs/plugin-react - React support for Vite
- typescript - Type checking and compilation
- tsx - TypeScript execution for development server
- esbuild - Fast JavaScript bundler for production builds
- @replit/vite-plugin-* - Replit-specific development enhancements

**Routing**
- wouter - Lightweight client-side routing library (1KB alternative to React Router)

**Notable Architecture Decisions**

1. **Shared Schema Pattern**: The `shared/` directory contains TypeScript types and Zod schemas used by both frontend and backend, ensuring type consistency across the stack

2. **Hybrid Storage**: IStorage interface allows the application to work with in-memory storage during development and switch to PostgreSQL for production without code changes

3. **Static Job Data**: Job listings are hardcoded in `shared/jobs.ts` rather than database-driven, simplifying the application for the current use case

4. **File Upload Strategy**: Files are stored on the local filesystem rather than cloud storage, suitable for development but would need migration to S3/similar for production scaling

5. **No Authentication**: While user schema exists, authentication is not implemented in the current application flow

6. **Form Validation**: Client-side validation using Zod schemas mirrors backend validation, providing immediate feedback while maintaining server-side security