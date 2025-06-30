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

### Development

```bash
# Start both frontend and backend in development mode
npm run dev

# Start only the frontend
npm run start:frontend

# Start only the backend
npm run start:backend
```

### Building for Production

```bash
# Build all packages
npm run build
```

## Features

- Product browsing and searching
- Shopping cart functionality
- User authentication
- Order management
- Admin panel for product management