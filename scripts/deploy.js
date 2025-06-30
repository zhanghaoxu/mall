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
  console.error('Please install Docker to continue with deployment.');
  rl.close();
  process.exit(1);
}

console.log('This script will help you deploy the application using Docker.');
console.log('\nOptions:');
console.log('1. Build and run Docker containers locally');
console.log('2. Build Docker images only');
console.log('3. Exit');

rl.question('\nSelect an option (1-3): ', (answer) => {
  const option = parseInt(answer.trim(), 10);
  
  switch (option) {
    case 1:
      buildAndRunDockerContainers();
      break;
    case 2:
      buildDockerImages();
      break;
    case 3:
      console.log('Exiting...');
      rl.close();
      break;
    default:
      console.log('Invalid option. Exiting...');
      rl.close();
      break;
  }
});

function buildDockerImages() {
  console.log('\nBuilding Docker images...');
  
  try {
    // Build the application first
    console.log('Building the application...');
    execSync('npm run build', { stdio: 'inherit' });
    
    // Build Docker images
    console.log('\nBuilding backend Docker image...');
    execSync('docker build -t mall-backend -f packages/backend/Dockerfile .', { stdio: 'inherit' });
    
    console.log('\nDocker images built successfully!');
    console.log('\nYou can run the containers with:');
    console.log('docker run -d -p 12001:12001 --name mall-backend mall-backend');
    
    rl.close();
  } catch (error) {
    console.error('Error building Docker images:', error.message);
    rl.close();
    process.exit(1);
  }
}

function buildAndRunDockerContainers() {
  console.log('\nBuilding and running Docker containers...');
  
  try {
    // Check if containers already exist
    const existingContainers = execSync('docker ps -a --format "{{.Names}}"', { encoding: 'utf8' });
    
    if (existingContainers.includes('mall-backend')) {
      console.log('Stopping and removing existing containers...');
      execSync('docker stop mall-backend || true', { stdio: 'inherit' });
      execSync('docker rm mall-backend || true', { stdio: 'inherit' });
    }
    
    if (existingContainers.includes('mall-mongodb')) {
      rl.question('MongoDB container already exists. Do you want to keep it? (y/n): ', (answer) => {
        if (answer.toLowerCase() === 'n') {
          console.log('Stopping and removing MongoDB container...');
          execSync('docker stop mall-mongodb || true', { stdio: 'inherit' });
          execSync('docker rm mall-mongodb || true', { stdio: 'inherit' });
          startMongoDB();
        } else {
          console.log('Keeping existing MongoDB container...');
          buildAndStartBackend();
        }
      });
    } else {
      startMongoDB();
    }
  } catch (error) {
    console.error('Error managing Docker containers:', error.message);
    rl.close();
    process.exit(1);
  }
}

function startMongoDB() {
  console.log('\nStarting MongoDB container...');
  try {
    execSync(
      'docker run -d -p 27017:27017 --name mall-mongodb mongo:latest',
      { stdio: 'inherit' }
    );
    console.log('MongoDB container started successfully.');
    buildAndStartBackend();
  } catch (error) {
    console.error('Failed to start MongoDB container:', error.message);
    rl.close();
    process.exit(1);
  }
}

function buildAndStartBackend() {
  try {
    // Build the application
    console.log('\nBuilding the application...');
    execSync('npm run build', { stdio: 'inherit' });
    
    // Build and start backend container
    console.log('\nBuilding and starting backend container...');
    execSync('docker build -t mall-backend -f packages/backend/Dockerfile .', { stdio: 'inherit' });
    execSync(
      'docker run -d -p 12001:12001 --name mall-backend --link mall-mongodb:mongodb mall-backend',
      { stdio: 'inherit' }
    );
    
    console.log('\nContainers started successfully!');
    console.log('\nYou can access the application at:');
    console.log('- Backend API: http://localhost:12001/api');
    
    rl.close();
  } catch (error) {
    console.error('Error building and starting containers:', error.message);
    rl.close();
    process.exit(1);
  }
}