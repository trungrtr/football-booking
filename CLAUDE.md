# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a football field booking system (Hệ thống đặt sân bóng) built with Node.js, Express, and SQL Server. The project follows a layered MVC architecture with Handlebars templating for the frontend.

## Development Commands

### Running the Application
- `npm start` - Start the development server with nodemon (includes --inspect for debugging)
- `npm run watch` - Watch SCSS files in `public/scss/` and automatically compile to CSS in `public/css/`

### Database
The application uses SQL Server with connection pooling. Database credentials are stored in `.env`:
- `DB_USER` - SQL Server username
- `DB_PASSWORD` - SQL Server password
- `DB_SERVER` - SQL Server hostname (default: localhost)
- `DB_DATABASE` - Database name (default: QuanLyDatSanBong)

## Architecture

### Directory Structure
```
config/          - Database configuration and connection management
models/          - Data model definitions (SQL table structures)
services/        - Business logic layer (e.g., booking validation, conflict checking)
controllers/     - Request handlers that bridge routes and services
routes/          - Express route definitions (URL → controller mapping)
middlewares/     - Express middleware (authentication, validation, etc.)
utils/           - Shared utility functions (formatting, helpers)
views/           - Handlebars templates
  ├── layouts/   - Common layout templates (header, footer)
  ├── partials/  - Reusable UI components
  └── *.hbs      - Page-specific templates
public/          - Static assets
  ├── scss/      - Source SCSS files
  ├── css/       - Compiled CSS (auto-generated from SCSS)
  ├── js/        - Client-side JavaScript
  └── images/    - Static images
```

### Key Patterns

**Database Connection**: The `config/db.js` module exports a `connectDB()` function that establishes a connection pool to SQL Server. The pool is cached and reused across requests.

**Layered Architecture**: The project follows a strict separation of concerns:
- Routes define URL patterns and delegate to controllers
- Controllers handle HTTP request/response and delegate business logic to services
- Services contain business logic and interact with models
- Models define data structures and database queries

**Templating**: Express-Handlebars is configured in `app.js` with:
- Default layout: `views/layouts/main.hbs`
- Layouts directory: `views/layouts/`
- Partials directory: `views/partials/`

### Database Configuration

The SQL Server connection uses:
- Encryption enabled (`encrypt: true`)
- Trust server certificate for local development (`trustServerCertificate: true`)
- Connection pooling for performance

### Frontend Development

SCSS files in `public/scss/` are compiled to CSS in `public/css/`. Use `npm run watch` during development to automatically recompile on file changes.

## Important Notes

- The project is currently in early development - most directories (models, services, controllers, routes, middlewares, utils) are empty and need to be implemented
- Database name is `QuanLyDatSanBong` - ensure this database exists in SQL Server before running
- The application uses Vietnamese language in comments and documentation
- Environment variables are required - copy `.env` file structure for local development
