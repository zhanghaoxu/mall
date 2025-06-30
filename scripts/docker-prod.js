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

console.log('This script will help you run the application in production mode using Docker.');
console.log('\nOptions:');
console.log('1. Start production environment');
console.log('2. Start production environment and rebuild containers');
console.log('3. Stop production environment');
console.log('4. View logs');
console.log('5. Seed database');
console.log('6. Exit');

rl.question('\nSelect an option (1-6): ', (answer) => {
  const option = parseInt(answer.trim(), 10);
  
  switch (option) {
    case 1:
      startProdEnvironment(false);
      break;
    case 2:
      startProdEnvironment(true);
      break;
    case 3:
      stopProdEnvironment();
      break;
    case 4:
      viewLogs();
      break;
    case 5:
      seedDatabase();
      break;
    case 6:
      console.log('Exiting...');
      rl.close();
      break;
    default:
      console.log('Invalid option. Exiting...');
      rl.close();
      break;
  }
});

function startProdEnvironment(rebuild) {
  console.log(`\nStarting production environment${rebuild ? ' and rebuilding containers' : ''}...`);
  
  try {
    const command = rebuild
      ? 'docker-compose up --build -d'
      : 'docker-compose up -d';
    
    execSync(command, { stdio: 'inherit' });
    
    console.log('\nProduction environment started successfully!');
    console.log('\nYou can access the application at:');
    console.log('- Backend API: http://localhost:12001/api');
    console.log('\nTo view logs, run:');
    console.log('npm run docker:prod:logs');
    
    rl.close();
  } catch (error) {
    console.error('Error starting production environment:', error.message);
    rl.close();
    process.exit(1);
  }
}

function stopProdEnvironment() {
  console.log('\nStopping production environment...');
  
  try {
    execSync('docker-compose down', { stdio: 'inherit' });
    
    console.log('\nProduction environment stopped successfully!');
    
    rl.close();
  } catch (error) {
    console.error('Error stopping production environment:', error.message);
    rl.close();
    process.exit(1);
  }
}

function viewLogs() {
  console.log('\nViewing logs...');
  console.log('Press Ctrl+C to exit logs view.');
  
  try {
    execSync('docker-compose logs -f', { stdio: 'inherit' });
    
    rl.close();
  } catch (error) {
    // User pressed Ctrl+C to exit logs view
    rl.close();
  }
}

function seedDatabase() {
  console.log('\nSeeding database...');
  
  try {
    execSync('docker-compose exec backend npm run seed', { stdio: 'inherit' });
    
    console.log('\nDatabase seeded successfully!');
    
    rl.close();
  } catch (error) {
    console.error('Error seeding database:', error.message);
    rl.close();
    process.exit(1);
  }
}