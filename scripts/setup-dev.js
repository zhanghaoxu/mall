#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Check if .env files exist, if not create them
const backendEnvPath = path.join(__dirname, '..', 'packages', 'backend', '.env');
if (!fs.existsSync(backendEnvPath)) {
  console.log('Creating backend .env file...');
  const backendEnvExample = path.join(__dirname, '..', 'packages', 'backend', '.env.example');
  
  if (fs.existsSync(backendEnvExample)) {
    fs.copyFileSync(backendEnvExample, backendEnvPath);
    console.log('Backend .env file created from .env.example');
  } else {
    // Create a default .env file
    fs.writeFileSync(backendEnvPath, `PORT=12001
MONGODB_URI=mongodb://localhost:27017/mall
JWT_SECRET=your_jwt_secret
NODE_ENV=development
`);
    console.log('Backend .env file created with default values');
  }
}

// Build shared package first
console.log('Building shared package...');
try {
  execSync('npm run build --workspace=@mall/shared', { stdio: 'inherit' });
  console.log('Shared package built successfully');
} catch (error) {
  console.error('Failed to build shared package:', error.message);
  process.exit(1);
}

console.log('\nSetup complete! You can now run the development servers:');
console.log('- npm run dev          # Run both frontend and backend');
console.log('- npm run dev:frontend # Run only frontend');
console.log('- npm run dev:backend  # Run only backend');
console.log('\nHappy coding! 🚀');