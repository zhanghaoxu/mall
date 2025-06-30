#!/usr/bin/env node

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// Check if the build exists
const frontendBuildPath = path.join(__dirname, '..', 'packages', 'frontend', 'dist');
const backendBuildPath = path.join(__dirname, '..', 'packages', 'backend', 'dist');

if (!fs.existsSync(frontendBuildPath) || !fs.existsSync(backendBuildPath)) {
  console.log('Build files not found. Running build first...');
  require('child_process').execSync('npm run build', { stdio: 'inherit' });
}

// Start the backend server
console.log('Starting backend server...');
const backendProcess = spawn('node', ['packages/backend/dist/index.js'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production'
  }
});

backendProcess.on('close', code => {
  console.log(`Backend server exited with code ${code}`);
  process.exit(code);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\nReceived SIGINT. Shutting down...');
  backendProcess.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nReceived SIGTERM. Shutting down...');
  backendProcess.kill();
  process.exit(0);
});