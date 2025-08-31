# Overview

This is a full-stack web application built with React on the frontend and Express.js on the backend. The project appears to be a personal portfolio website showcasing professional experience, skills, and projects. It features a modern, responsive design with smooth animations and scroll effects, built using TypeScript throughout the stack.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool and development server
- **Routing**: Uses Wouter for client-side routing with a simple single-page application structure
- **UI Components**: Built with shadcn/ui component library providing a comprehensive set of accessible React components based on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming, featuring a dark theme design with gradient effects
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers
- **Animations**: Custom scroll reveal hooks and CSS animations for enhanced user experience

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Structure**: RESTful API design with routes prefixed under `/api`
- **Data Layer**: Abstract storage interface pattern allowing for multiple implementations (currently includes in-memory storage)
- **Request Handling**: Express middleware for JSON parsing, URL encoding, and request/response logging
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Setup**: Integrated with Vite in development mode for seamless full-stack development

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema**: Defines user table with username/password authentication structure
- **Migrations**: Drizzle Kit for database schema migrations and management
- **Validation**: Zod schemas for runtime type validation integrated with Drizzle

## Authentication & Authorization
- **Session Management**: Prepared for PostgreSQL session storage using connect-pg-simple
- **User Management**: Basic user creation and retrieval operations defined in storage interface
- **Security**: Password handling and user authentication infrastructure in place

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database using @neondatabase/serverless driver
- **Session Store**: PostgreSQL-based session storage with connect-pg-simple

## UI & Design Libraries
- **Radix UI**: Comprehensive collection of accessible, unstyled React components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library based on Radix UI with Tailwind styling

## Development Tools
- **Vite**: Fast build tool and development server with React plugin
- **TypeScript**: Type safety across the entire application stack
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins for Replit platform

## Third-party Integrations
- **Google Fonts**: Custom font loading for Inter, Architects Daughter, DM Sans, Fira Code, and Geist Mono
- **Unsplash**: Image hosting service for portfolio images and visual content
- **Email Integration**: Contact form with email functionality (mailto links)