# Contributing to Mall

Thank you for your interest in contributing to Mall! This document provides guidelines and instructions for contributing to this monorepo project.

## Monorepo Structure

This project is organized as a monorepo using npm workspaces:

- `packages/frontend`: React-based frontend application
- `packages/backend`: Node.js/Express backend API
- `packages/shared`: Shared utilities and types used by both frontend and backend

## Development Workflow

### Setting Up the Development Environment

1. Clone the repository:
   ```bash
   git clone https://github.com/zhanghaoxu/mall.git
   cd mall
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development servers:
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start them individually
   npm run dev:frontend
   npm run dev:backend
   npm run dev:shared
   ```

### Creating a New Package

To create a new package in the monorepo:

```bash
npm run create-package <package-name> [package-type]
```

Available package types:
- `lib` (default): Library package
- `app`: Application package (includes server setup)
- `ui`: UI component package (includes Storybook)

### Code Style and Linting

We use ESLint and Prettier to maintain code quality:

```bash
# Lint all packages
npm run lint

# Format code
npm run format
```

## Version Management with Changesets

This project uses [Changesets](https://github.com/changesets/changesets) for version management.

### Creating a Changeset

When you make changes that require a version bump:

```bash
npm run changeset
```

This will prompt you to:
1. Select which packages need to be released
2. Choose the semver increment type (major, minor, patch)
3. Write a summary of the changes

### Versioning and Publishing

The CI/CD pipeline will automatically:
1. Create a PR with version updates when changesets are added to the main branch
2. Publish packages to npm when the version PR is merged

## Pull Request Process

1. Fork the repository and create a new branch from `main`
2. Make your changes and ensure tests pass
3. Add a changeset if your changes require a version bump
4. Submit a pull request to the `main` branch
5. Address any review comments

## Testing

Run tests for all packages:

```bash
npm run test
```

## Building for Production

Build all packages:

```bash
npm run build
```

## License

By contributing to Mall, you agree that your contributions will be licensed under the project's MIT License.