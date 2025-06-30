# Mall - E-commerce Application

A simple e-commerce application with frontend and backend functionality, built using a monorepo architecture.

## Project Structure

This project is organized as a monorepo using npm workspaces:

- `packages/frontend`: React-based frontend application
- `packages/backend`: Node.js/Express backend API
- `packages/shared`: Shared utilities and types used by both frontend and backend

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm (v7 or later)

### Installation

```bash
# Clone the repository
git clone https://github.com/zhanghaoxu/mall.git
cd mall

# Install dependencies
npm install
```

The installation process will automatically run the setup script, which:
1. Creates necessary environment files if they don't exist
2. Builds the shared package for use by other packages

If you need to run the setup manually:
```bash
npm run setup
```

### Database Setup

To set up the MongoDB database:

```bash
npm run setup:db
```

This script provides options to:
- Use a local MongoDB installation
- Use a Docker container for MongoDB
- Skip database setup if you prefer to configure it manually

The script will update the backend `.env` file with the appropriate connection string.

#### Seeding the Database

To populate the database with initial data:

```bash
# For production build
npm run seed

# For development (using ts-node)
npm run seed:dev
```

This will create:
- Sample product categories
- Sample products
- Admin user (admin@example.com / admin123)
- Regular user (user@example.com / user123)

### Git Hooks

To set up Git hooks for consistent commit messages and code quality checks:

```bash
npm run setup:git-hooks
```

This will set up:
- A commit message template for consistent formatting
- Pre-commit hooks for linting and formatting
- Commit message hooks to remind about creating changesets

### VSCode Setup

For the best development experience in VSCode, open the workspace file:

```bash
code mall.code-workspace
```

This workspace configuration includes:
- Recommended extensions
- Formatting on save
- ESLint integration
- Optimized folder structure for the monorepo

### Development

```bash
# Start all packages in development mode with colored output
npm run dev

# Start only specific packages
npm run dev:frontend  # Start frontend in dev mode
npm run dev:backend   # Start backend in dev mode
npm run dev:shared    # Start shared package in watch mode

# Start frontend and backend using concurrently (alternative)
npm run dev:concurrent

# Start only the frontend server
npm run start:frontend

# Start only the backend server
npm run start:backend

# Format code
npm run format

# Lint code
npm run lint
```

The main `dev` script provides:
- Colored output for each package
- Proper shutdown of all processes
- Automatic building of dependencies in the correct order

#### Development with Docker

You can also run the development environment using Docker:

```bash
# Interactive Docker development script
npm run docker:dev:interactive

# Or use individual commands:

# Start development environment with Docker
npm run docker:dev

# Start and rebuild containers
npm run docker:dev:build

# Stop development containers
npm run docker:dev:down

# View logs
npm run docker:dev:logs
```

This will start:
- MongoDB container
- Backend container with hot-reloading
- Frontend container with hot-reloading

### Building for Production

```bash
# Build all packages
npm run build
```

### Running in Production

```bash
# Start the application in production mode
npm start
```

This will:
1. Check if the build exists, and build if necessary
2. Start the backend server in production mode
3. Serve the frontend static files from the backend

### Deployment

The project includes Docker support for easy deployment:

```bash
# Run the deployment script
npm run deploy
```

This interactive script will guide you through:
1. Building and running Docker containers locally
2. Building Docker images only (for custom deployment)

Alternatively, you can use Docker:

```bash
# Interactive Docker production script
npm run docker:prod:interactive

# Or use individual commands:

# Start all services
npm run docker:prod

# Start and rebuild containers
npm run docker:prod:build

# Stop all services
npm run docker:prod:down

# View logs
npm run docker:prod:logs
```

Or directly with docker-compose:

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down
```

Requirements:
- Docker installed on your system
- Docker Compose installed on your system

## Version Management with Changesets

This project uses [Changesets](https://github.com/changesets/changesets) for version management and publishing.

### Creating a Changeset

When you make changes to the codebase that require a version bump, create a changeset:

```bash
npm run changeset
```

This will prompt you to:
1. Select which packages need to be released
2. Choose the semver increment type (major, minor, patch)
3. Write a summary of the changes

Alternatively, you can use the interactive script for a more guided experience:

```bash
npm run changeset:interactive
```

This script will:
1. Show you a numbered list of packages to choose from
2. Ask for the bump type for each selected package
3. Prompt for a summary of the changes

### Versioning Packages

To update package versions based on changesets:

```bash
npm run version
```

This command:
- Updates package versions according to the changesets
- Updates internal dependencies between packages
- Generates or updates CHANGELOG.md files
- Removes the processed changesets

### Publishing Packages

To build and publish packages:

```bash
npm run release
```

## Features

- Product browsing and searching
- Shopping cart functionality
- User authentication
- Order management
- Admin panel for product management
- Monorepo structure with Changesets for version management