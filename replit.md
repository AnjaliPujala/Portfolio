# Overview

This is a full-stack portfolio web application built for Anjali Pujala, a Computer Science student specializing in AI. The application serves as a professional portfolio showcasing her experience, projects, education, skills, and achievements. It features a modern, dark-themed design with smooth scrolling navigation and responsive layout.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: TailwindCSS with custom dark theme configuration and CSS variables
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility
- **State Management**: TanStack Query for server state management
- **Routing**: Single-page application with smooth scroll navigation between sections

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: TSX for TypeScript execution in development
- **Production Build**: ESBuild for fast bundling and compilation
- **Storage Interface**: Abstracted storage layer with in-memory implementation for user data

## Database Schema
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured via Neon serverless driver
- **Schema**: Users table with UUID primary keys, username, and password fields
- **Migrations**: Drizzle Kit for database schema management

## Styling and Design System
- **Theme**: Custom dark theme with CSS variables for consistent color palette
- **Typography**: Inter font family with multiple Google Fonts loaded
- **Components**: Modular component architecture with shadcn/ui design system
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Icons**: Lucide React icons and React Icons for comprehensive icon coverage

## Development Tools
- **Hot Reload**: Vite HMR for instant development feedback
- **Type Checking**: Strict TypeScript configuration with path mapping
- **Code Quality**: ESLint and Prettier integration (implied by project structure)
- **Error Handling**: Runtime error overlay plugin for development

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, TypeScript support
- **Build Tools**: Vite with React plugin and TypeScript support
- **Development**: TSX for TypeScript execution, ESBuild for production builds

## UI and Styling
- **TailwindCSS**: Utility-first CSS framework with PostCSS and Autoprefixer
- **Shadcn/ui**: Complete UI component library built on Radix UI primitives
- **Icons**: Lucide React for modern icons, React Icons for extended icon sets
- **Fonts**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)

## Database and Backend
- **Drizzle ORM**: Type-safe ORM with Zod schema validation
- **Neon Database**: Serverless PostgreSQL database service
- **Express.js**: Web application framework with session management
- **Session Storage**: connect-pg-simple for PostgreSQL session store

## Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Class Management**: clsx and tailwind-merge for conditional CSS classes
- **Form Handling**: React Hook Form with Hookform Resolvers
- **State Management**: TanStack React Query for server state
- **Carousel**: Embla Carousel React for interactive components

## Replit Integration
- **Development Plugins**: Replit-specific Vite plugins for enhanced development experience
- **Error Handling**: Runtime error modal plugin for development debugging
- **Development Tools**: Cartographer and dev banner plugins for Replit environment