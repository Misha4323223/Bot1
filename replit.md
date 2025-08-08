# Overview

This is a full-stack chat application built with React frontend and Express backend. The application allows users to create chat sessions and exchange messages with a **local AI assistant** that runs entirely in the Replit environment. It features a modern UI with shadcn/ui components, real-time message handling, and a responsive design that works on both desktop and mobile devices.

The application uses **@xenova/transformers** to run AI language models (GPT-2/DistilGPT-2) locally without external API calls, ensuring complete privacy and no data transmission to external services. The AI responds in Russian and provides intelligent conversational capabilities while working entirely offline.

The application is structured as a monorepo with shared schema definitions between frontend and backend, ensuring type safety across the entire stack. It includes chat history management, message persistence, and a clean conversation interface with suggested prompts for new users.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Mobile Responsiveness**: Uses custom mobile detection hooks and responsive design patterns

## Backend Architecture
- **Framework**: Express.js with TypeScript running in ESM mode
- **API Design**: RESTful API with endpoints for chat and message management
- **Request Handling**: JSON parsing with custom logging middleware for API requests
- **Error Handling**: Centralized error handling middleware with proper status codes
- **Development Setup**: Hot reloading with Vite integration in development mode

## Data Storage
- **Database**: PostgreSQL configured through Drizzle ORM with Neon serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Fallback Storage**: In-memory storage implementation for development/testing
- **Data Models**: Chats table with id, title, and timestamps; Messages table with chat references, role (user/assistant), content, and timestamps

## Authentication & Session Management
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Security**: CORS configuration and secure cookie settings
- **No Authentication**: Currently implements a guest-mode chat system without user accounts

## Local AI Implementation
- **AI Library**: @xenova/transformers for running language models locally in Node.js
- **Models**: GPT-2 and DistilGPT-2 models with automatic fallback strategy
- **Language Support**: Russian language processing with custom response generation
- **Privacy**: Complete local processing without external API calls or data transmission
- **Model Loading**: Automatic model initialization with quantization for performance
- **Response Generation**: Context-aware responses based on user input patterns
- **Error Handling**: Robust fallback to rule-based responses when model fails

## Build & Deployment
- **Frontend Build**: Vite bundling with TypeScript compilation and asset optimization
- **Backend Build**: esbuild for server bundle creation with external package handling
- **Development**: Concurrent frontend and backend development with hot reloading
- **Type Safety**: Shared schema definitions between client and server using Zod validation

# Recent Implementation Changes (August 2025)

## Local AI Chat System Implementation
Successfully implemented a fully local AI chat system that works entirely within Replit environment:

### Technical Approach
1. **Initial Attempt**: Tried Ollama + Llama 3.2 but failed due to Replit environment limitations
2. **External API Failures**: Attempted Hugging Face and other external APIs but rejected due to privacy requirements
3. **Final Solution**: Implemented @xenova/transformers for true local AI processing

### Key Features Implemented
- **Complete Privacy**: Zero external API calls, all processing happens locally
- **Russian Language Support**: Custom response generation with Russian-specific logic
- **Model Fallback Strategy**: Primary GPT-2, fallback to DistilGPT-2, final fallback to rule-based responses
- **Intelligent Response Generation**: Context-aware responses based on user input patterns
- **Performance Optimization**: Model quantization and efficient loading strategies

### Files Modified
- `server/routes.ts`: Added AI model initialization and response generation logic
- `client/src/components/chat/sidebar.tsx`: Updated to show local model status
- `client/src/components/chat/messages.tsx`: Updated welcome message for local AI
- `package.json`: Added @xenova/transformers dependency

### User Requirements Met
- ✅ Local AI without external dependencies
- ✅ Russian language support
- ✅ ChatGPT-like interface
- ✅ Complete privacy (no external data transmission)
- ✅ Free to use without API keys
- ✅ Works in Replit environment

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver for database connections
- **drizzle-orm** & **drizzle-kit**: Type-safe database ORM and migration tools
- **express**: Web framework for the backend API server
- **@tanstack/react-query**: Server state management and caching for React

## AI & Machine Learning Dependencies
- **@xenova/transformers**: Local AI model execution library for running language models in JavaScript/Node.js
- **GPT-2/DistilGPT-2 Models**: Pre-trained language models for text generation (automatically downloaded)
- **ONNX Runtime**: Backend engine for model inference (included with transformers)

## UI & Styling Dependencies
- **@radix-ui/***: Comprehensive set of accessible UI primitives for components
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Utility for creating component variants
- **lucide-react**: Icon library for consistent iconography

## Development & Build Tools
- **vite**: Frontend build tool and development server
- **esbuild**: Backend bundling for production builds
- **typescript**: Type checking and compilation
- **@replit/vite-plugin-***: Replit-specific development plugins for error handling and code mapping

## Validation & Utilities
- **zod**: Runtime type validation and schema definition
- **axios**: HTTP client for API requests
- **wouter**: Lightweight routing library for React
- **date-fns**: Date manipulation and formatting utilities