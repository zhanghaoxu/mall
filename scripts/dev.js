#!/usr/bin/env node

const { spawn } = require('child_process');
const readline = require('readline');

// Set up readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Define colors for different processes
const colors = {
  shared: '\x1b[36m', // Cyan
  backend: '\x1b[32m', // Green
  frontend: '\x1b[35m', // Magenta
  reset: '\x1b[0m'     // Reset
};

// Store child processes
const processes = {};

// Function to start a process
function startProcess(name, command, args) {
  console.log(`${colors[name]}Starting ${name}...${colors.reset}`);
  
  const process = spawn(command, args, { 
    stdio: ['pipe', 'pipe', 'pipe'],
    shell: true
  });
  
  processes[name] = process;
  
  process.stdout.on('data', (data) => {
    const lines = data.toString().split('\n');
    lines.forEach(line => {
      if (line.trim()) {
        console.log(`${colors[name]}[${name}] ${line}${colors.reset}`);
      }
    });
  });
  
  process.stderr.on('data', (data) => {
    const lines = data.toString().split('\n');
    lines.forEach(line => {
      if (line.trim()) {
        console.log(`${colors[name]}[${name}] ERROR: ${line}${colors.reset}`);
      }
    });
  });
  
  process.on('close', (code) => {
    console.log(`${colors[name]}[${name}] Process exited with code ${code}${colors.reset}`);
    delete processes[name];
    
    // If all processes have exited, exit the script
    if (Object.keys(processes).length === 0) {
      rl.close();
      process.exit(0);
    }
  });
  
  return process;
}

// Function to stop a process
function stopProcess(name) {
  if (processes[name]) {
    console.log(`${colors[name]}Stopping ${name}...${colors.reset}`);
    processes[name].kill();
  }
}

// Function to stop all processes
function stopAllProcesses() {
  console.log('\nStopping all processes...');
  Object.keys(processes).forEach(name => {
    stopProcess(name);
  });
}

// Start all processes
console.log('Starting development servers...');

// Start shared package in watch mode
startProcess('shared', 'npm', ['run', 'dev', '--workspace=@mall/shared']);

// Wait a bit for shared to start building before starting backend and frontend
setTimeout(() => {
  // Start backend
  startProcess('backend', 'npm', ['run', 'dev', '--workspace=@mall/backend']);
  
  // Start frontend
  startProcess('frontend', 'npm', ['run', 'dev', '--workspace=@mall/frontend']);
  
  console.log('\n🚀 Development servers started!');
  console.log('Press Ctrl+C to stop all servers\n');
}, 2000);

// Handle process termination
process.on('SIGINT', () => {
  console.log('\nReceived SIGINT. Shutting down...');
  stopAllProcesses();
  setTimeout(() => {
    rl.close();
    process.exit(0);
  }, 1000);
});

process.on('SIGTERM', () => {
  console.log('\nReceived SIGTERM. Shutting down...');
  stopAllProcesses();
  setTimeout(() => {
    rl.close();
    process.exit(0);
  }, 1000);
});