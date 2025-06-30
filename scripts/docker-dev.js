#!/usr/bin/env node

const { execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Check if Docker is installed
let dockerInstalled = false;
try {
  execSync('docker --version', { stdio: 'ignore' });
  dockerInstalled = true;
} catch (error) {
  console.error('Docker is not installed or not in PATH.');
  console.error('Please install Docker to continue.');
  rl.close();
  process.exit(1);
}

// Check if Docker Compose is installed
let dockerComposeInstalled = false;
try {
  execSync('docker-compose --version', { stdio: 'ignore' });
  dockerComposeInstalled = true;
} catch (error) {
  console.error('Docker Compose is not installed or not in PATH.');
  console.error('Please install Docker Compose to continue.');
  rl.close();
  process.exit(1);
}

console.log('This script will help you run the application in development mode using Docker.');
console.log('\nOptions:');
console.log('1. Start development environment');
console.log('2. Start development environment and rebuild containers');
console.log('3. Stop development environment');
console.log('4. View logs');
console.log('5. Exit');

rl.question('\nSelect an option (1-5): ', (answer) => {
  const option = parseInt(answer.trim(), 10);
  
  switch (option) {
    case 1:
      startDevEnvironment(false);
      break;
    case 2:
      startDevEnvironment(true);
      break;
    case 3:
      stopDevEnvironment();
      break;
    case 4:
      viewLogs();
      break;
    case 5:
      console.log('Exiting...');
      rl.close();
      break;
    default:
      console.log('Invalid option. Exiting...');
      rl.close();
      break;
  }
});

function startDevEnvironment(rebuild) {
  console.log(`\nStarting development environment${rebuild ? ' and rebuilding containers' : ''}...`);
  
  try {
    const command = rebuild
      ? 'docker-compose -f docker-compose.dev.yml up --build -d'
      : 'docker-compose -f docker-compose.dev.yml up -d';
    
    execSync(command, { stdio: 'inherit' });
    
    console.log('\nDevelopment environment started successfully!');
    console.log('\nYou can access the application at:');
    console.log('- Frontend: http://localhost:12000');
    console.log('- Backend API: http://localhost:12001/api');
    console.log('\nTo view logs, run:');
    console.log('npm run docker:dev:logs');
    
    rl.close();
  } catch (error) {
    console.error('Error starting development environment:', error.message);
    rl.close();
    process.exit(1);
  }
}

function stopDevEnvironment() {
  console.log('\nStopping development environment...');
  
  try {
    execSync('docker-compose -f docker-compose.dev.yml down', { stdio: 'inherit' });
    
    console.log('\nDevelopment environment stopped successfully!');
    
    rl.close();
  } catch (error) {
    console.error('Error stopping development environment:', error.message);
    rl.close();
    process.exit(1);
  }
}

function viewLogs() {
  console.log('\nViewing logs...');
  console.log('Press Ctrl+C to exit logs view.');
  
  try {
    execSync('docker-compose -f docker-compose.dev.yml logs -f', { stdio: 'inherit' });
    
    rl.close();
  } catch (error) {
    // User pressed Ctrl+C to exit logs view
    rl.close();
  }
}