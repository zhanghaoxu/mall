#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Check if MongoDB is installed
let mongoInstalled = false;
try {
  execSync('mongod --version', { stdio: 'ignore' });
  mongoInstalled = true;
} catch (error) {
  console.log('MongoDB is not installed or not in PATH.');
}

// Check if Docker is installed
let dockerInstalled = false;
try {
  execSync('docker --version', { stdio: 'ignore' });
  dockerInstalled = true;
} catch (error) {
  console.log('Docker is not installed or not in PATH.');
}

if (!mongoInstalled && !dockerInstalled) {
  console.error('Neither MongoDB nor Docker is installed. Please install one of them to continue.');
  rl.close();
  process.exit(1);
}

// Ask user which method to use
console.log('\nHow would you like to set up MongoDB?');
if (mongoInstalled) console.log('1. Use local MongoDB installation');
if (dockerInstalled) console.log('2. Use Docker container');
console.log('3. Skip database setup (I\'ll set it up manually)');

rl.question('> ', (answer) => {
  const option = parseInt(answer.trim(), 10);
  
  if (option === 1 && mongoInstalled) {
    setupLocalMongoDB();
  } else if (option === 2 && dockerInstalled) {
    setupDockerMongoDB();
  } else if (option === 3) {
    console.log('Skipping database setup.');
    updateEnvFile();
    rl.close();
  } else {
    console.log('Invalid option. Exiting.');
    rl.close();
    process.exit(1);
  }
});

function setupLocalMongoDB() {
  console.log('\nSetting up local MongoDB...');
  
  // Create data directory if it doesn't exist
  const dataDir = path.join(__dirname, '..', 'data', 'db');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  
  console.log('Created data directory at:', dataDir);
  console.log('\nTo start MongoDB manually, run:');
  console.log(`mongod --dbpath "${dataDir}"`);
  
  updateEnvFile('mongodb://localhost:27017/mall');
  rl.close();
}

function setupDockerMongoDB() {
  console.log('\nSetting up MongoDB with Docker...');
  
  // Check if container already exists
  let containerExists = false;
  try {
    execSync('docker ps -a --filter "name=mall-mongodb" --format "{{.Names}}"', { stdio: 'pipe' })
      .toString()
      .trim();
    containerExists = true;
  } catch (error) {
    // Container doesn't exist
  }
  
  if (containerExists) {
    console.log('MongoDB container already exists. Starting it...');
    try {
      execSync('docker start mall-mongodb', { stdio: 'inherit' });
      console.log('MongoDB container started successfully.');
    } catch (error) {
      console.error('Failed to start MongoDB container:', error.message);
    }
  } else {
    console.log('Creating and starting MongoDB container...');
    try {
      // Create data directory if it doesn't exist
      const dataDir = path.join(__dirname, '..', 'data', 'mongodb');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      
      // Run MongoDB container
      execSync(
        `docker run --name mall-mongodb -d -p 27017:27017 -v "${dataDir}":/data/db mongo:latest`,
        { stdio: 'inherit' }
      );
      console.log('MongoDB container created and started successfully.');
    } catch (error) {
      console.error('Failed to create MongoDB container:', error.message);
    }
  }
  
  updateEnvFile('mongodb://localhost:27017/mall');
  
  console.log('\nTo stop the MongoDB container, run:');
  console.log('docker stop mall-mongodb');
  
  console.log('\nTo start the MongoDB container again, run:');
  console.log('docker start mall-mongodb');
  
  rl.close();
}

function updateEnvFile(mongoUri = '') {
  const backendEnvPath = path.join(__dirname, '..', 'packages', 'backend', '.env');
  
  // Create .env file if it doesn't exist
  if (!fs.existsSync(backendEnvPath)) {
    const defaultEnv = `PORT=12001
MONGODB_URI=${mongoUri || 'mongodb://localhost:27017/mall'}
JWT_SECRET=your_jwt_secret
NODE_ENV=development
`;
    fs.writeFileSync(backendEnvPath, defaultEnv);
    console.log('Created backend .env file with default values.');
  } else if (mongoUri) {
    // Update existing .env file
    let envContent = fs.readFileSync(backendEnvPath, 'utf8');
    
    if (envContent.includes('MONGODB_URI=')) {
      // Replace existing MongoDB URI
      envContent = envContent.replace(
        /MONGODB_URI=.*/,
        `MONGODB_URI=${mongoUri}`
      );
    } else {
      // Add MongoDB URI if it doesn't exist
      envContent += `\nMONGODB_URI=${mongoUri}`;
    }
    
    fs.writeFileSync(backendEnvPath, envContent);
    console.log('Updated MongoDB URI in backend .env file.');
  }
}