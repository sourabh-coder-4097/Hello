# Overview

This is a full-stack MicroSaaS application built with React/TypeScript frontend and Express.js backend. The application provides a complete SaaS foundation with authentication, payment processing, content management, and analytics. It includes features like user profiles, subscription management, blog system, admin dashboard, and Stripe integration for payments.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing with conditional rendering based on authentication state
- **UI Components**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Payment Integration**: Stripe Elements for secure payment processing

## Backend Architecture
- **Framework**: Express.js with TypeScript running in ESM mode
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: Custom Replit Auth integration using OpenID Connect with session-based authentication
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **API Design**: RESTful API endpoints with structured error handling and logging middleware

## Database Schema
- **Users Table**: Stores user profiles with Stripe customer integration and subscription status
- **Blog Posts Table**: Content management system with SEO-friendly slugs and publishing workflow
- **Analytics Table**: User activity tracking and metrics collection
- **Transactions Table**: Payment history and subscription tracking
- **Waitlist Table**: Lead capture and marketing functionality
- **Sessions Table**: Secure session storage for authentication

## Payment Processing
- **Stripe Integration**: Complete payment flow with subscription management
- **Subscription Plans**: Multiple pricing tiers with feature gating
- **Transaction Tracking**: Comprehensive payment history and analytics
- **Security**: PCI-compliant payment handling through Stripe Elements

## Content Management
- **Blog System**: Full CMS with draft/publish workflow, categories, and SEO optimization
- **Rich Content**: Support for featured images, excerpts, and read time estimation
- **Dynamic Routing**: SEO-friendly URLs with slug-based navigation

## Access Control
- **Role-based Authentication**: User roles with admin privileges
- **Route Protection**: Conditional rendering and API endpoint protection
- **Session Security**: HTTP-only cookies with secure session management

# External Dependencies

## Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Replit Auth**: OpenID Connect authentication provider
- **Stripe**: Payment processing and subscription management

## Frontend Libraries
- **shadcn/ui**: Pre-built accessible UI components
- **Tailwind CSS**: Utility-first CSS framework
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management with validation
- **Wouter**: Lightweight client-side routing

## Backend Services
- **Drizzle ORM**: Type-safe database operations and migrations
- **Express Session**: Session management middleware
- **Passport.js**: Authentication middleware for OpenID Connect

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire stack
- **ESBuild**: Production build optimization
- **PostCSS**: CSS processing with Autoprefixer