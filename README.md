# MovieApp

A comprehensive web application built with **Angular 16+** and **Spring Boot** for managing movies with admin dashboard and user interface. Features include OMDB API integration, JWT authentication, and role-based access control.

##  Features

###  Authentication & Authorization
- **JWT Token-based Authentication**
- **Role-based Access Control** (Admin/User)
- **Route Guards** for protected routes
- **Auto-logout** on token expiration

###  Admin Dashboard
- **Movie Management** - Full CRUD operations
- **OMDB API Integration** - Search and import movies
- **User Management** - Monitor and manage users
- **Bulk Operations** - Select and manage multiple items
- **Advanced Search & Filtering**
- **Data Export/Import** capabilities
- **Real-time Statistics**

###  User Interface  
- **Movie Browsing** - View all available movies
- **Advanced Search** - Filter by genre, year, rating
- **Movie Details** - Detailed information with IMDb links
- **Responsive Design** - Works on all devices
- **Rating System** - Rate and review movies

###  Technical Features
- **Reactive Forms** with validation
- **Material Design** UI components
- **Progressive Web App** capabilities
- **Lazy Loading** modules
- **HTTP Interceptors** for error handling
- **Loading States** and notifications
- **Caching System** for performance

##  Tech Stack

### Frontend
- **Angular 16+** - Progressive web framework
- **Angular Material** - UI component library
- **TypeScript** - Type-safe JavaScript
- **RxJS** - Reactive programming
- **Angular CLI** - Development tooling

### Backend
- **Spring Boot 3.0+** - Java framework
- **Spring Security** - Authentication & authorization
- **JWT** - JSON Web Tokens
- **MySQL** - Relational database
- **Liquibase** - Database migration
- **MapStruct** - Object mapping
- **Lombok** - Reduce boilerplate code

### External APIs
- **OMDB API** - Movie database integration

##  Prerequisites

Before running this project, make sure you have:

- **Node.js** (v16.0 or higher)
- **npm** package manager
- **Angular CLI** (`npm install -g @angular/cli`)
- **Java JDK** (version 11 or higher)
- **Maven** (v3.6 or higher)
- **MySQL** (v8.0 or higher)
- **Git** for version control

##  Installation

### 1. Clone the Repository

```bash
git clone https://github.com/devmohamedfarag/movie-management-app.git
cd movie-management-app
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd movie-app

# Install dependencies
npm install

# Install Angular Material
ng add @angular/material

# Install additional dependencies
npm install @angular/flex-layout
```

The backend will be available at `http://localhost:8080`

The frontend will be available at `http://localhost:4200`

##  User Roles

###  Admin User
- **Full movie management** (CRUD operations)
- **OMDB API integration** (search and import)
- **User management** (view, activate, deactivate)
- **System statistics** and analytics
- **Bulk operations** (import/export)
- **Access to admin dashboard**

###  Regular User
- **View movies** (browse, search, filter)
- **Movie details** (view comprehensive information)
- **Rating system** (rate and review movies)
- **Personal watchlist** (save favorite movies)
- **Responsive interface** (mobile-friendly)


## Responsive Design

The application is fully responsive and works seamlessly on:
- **Desktop** 
- **Tablet** 
- **Mobile**


## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.
