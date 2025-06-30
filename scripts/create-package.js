#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get package name from command line arguments
const packageName = process.argv[2];
const packageType = process.argv[3] || 'lib'; // Default to 'lib' if not specified

if (!packageName) {
  console.error('Please provide a package name');
  console.error('Usage: node create-package.js <package-name> [package-type]');
  console.error('Available package types: lib, app, ui');
  process.exit(1);
}

// Validate package name
if (!/^[a-z0-9-]+$/.test(packageName)) {
  console.error('Package name must contain only lowercase letters, numbers, and hyphens');
  process.exit(1);
}

// Create package directory
const packagesDir = path.join(__dirname, '..', 'packages');
const packageDir = path.join(packagesDir, packageName);

if (fs.existsSync(packageDir)) {
  console.error(`Package "${packageName}" already exists`);
  process.exit(1);
}

fs.mkdirSync(packageDir);
fs.mkdirSync(path.join(packageDir, 'src'));

// Create package.json
const packageJson = {
  name: `@mall/${packageName}`,
  version: '1.0.0',
  description: `${packageName} package for the mall application`,
  main: 'dist/index.js',
  types: 'dist/index.d.ts',
  scripts: {
    build: 'tsc',
    dev: 'tsc --watch',
    test: 'jest',
    lint: 'eslint src --ext .ts',
    'lint:fix': 'eslint src --ext .ts --fix',
  },
  dependencies: {
    '@mall/shared': '1.0.0',
  },
  devDependencies: {
    '@types/jest': '^29.5.5',
    '@types/node': '^20.8.2',
    'eslint': '^8.56.0',
    '@typescript-eslint/eslint-plugin': '^7.0.0',
    '@typescript-eslint/parser': '^7.0.0',
    'jest': '^29.7.0',
    'ts-jest': '^29.1.1',
    'typescript': '^5.2.2',
  },
};

// Add package-type specific configurations
if (packageType === 'app') {
  // For application packages (like frontend, backend)
  packageJson.scripts.start = 'node dist/index.js';
  packageJson.scripts.dev = 'ts-node-dev --respawn --transpile-only src/index.ts';
  packageJson.devDependencies['ts-node-dev'] = '^2.0.0';
} else if (packageType === 'ui') {
  // For UI component packages
  packageJson.scripts.storybook = 'start-storybook -p 6006';
  packageJson.scripts.build = 'tsc && vite build';
  packageJson.devDependencies['@storybook/react'] = '^7.0.0';
  packageJson.devDependencies['vite'] = '^4.4.11';
}

fs.writeFileSync(
  path.join(packageDir, 'package.json'),
  JSON.stringify(packageJson, null, 2)
);

// Create tsconfig.json
const tsConfig = {
  extends: '../../tsconfig.base.json',
  compilerOptions: {
    module: 'CommonJS',
    outDir: './dist',
    rootDir: './src',
  },
  include: ['src/**/*'],
  exclude: ['node_modules', '**/*.test.ts'],
};

fs.writeFileSync(
  path.join(packageDir, 'tsconfig.json'),
  JSON.stringify(tsConfig, null, 2)
);

// Create index.ts
fs.writeFileSync(
  path.join(packageDir, 'src', 'index.ts'),
  `// Export your package's public API here\n`
);

// Create README.md
fs.writeFileSync(
  path.join(packageDir, 'README.md'),
  `# @mall/${packageName}\n\n${packageName} package for the mall application.\n`
);

console.log(`Package "@mall/${packageName}" created successfully!`);
console.log(`To start working with your new package:`);
console.log(`1. cd packages/${packageName}`);
console.log(`2. Add your code to src/`);
console.log(`3. Import it in other packages with: import { ... } from '@mall/${packageName}'`);