#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Get all packages
const packagesDir = path.join(__dirname, '..', 'packages');
const packages = fs.readdirSync(packagesDir)
  .filter(dir => fs.statSync(path.join(packagesDir, dir)).isDirectory())
  .map(dir => `@mall/${dir}`);

// Ask which packages to include
console.log('Which packages would you like to include in this changeset?');
packages.forEach((pkg, i) => {
  console.log(`${i + 1}. ${pkg}`);
});
console.log('Enter package numbers separated by spaces (e.g., "1 3" for the first and third packages):');

rl.question('> ', (packageNumbers) => {
  const selectedPackages = packageNumbers.split(' ')
    .map(num => parseInt(num.trim(), 10))
    .filter(num => !isNaN(num) && num > 0 && num <= packages.length)
    .map(num => packages[num - 1]);

  if (selectedPackages.length === 0) {
    console.error('No valid packages selected. Exiting.');
    rl.close();
    process.exit(1);
  }

  console.log('\nSelected packages:');
  selectedPackages.forEach(pkg => console.log(`- ${pkg}`));

  // Ask for bump types
  const bumpTypes = {};
  let currentPackageIndex = 0;

  const askBumpType = () => {
    if (currentPackageIndex >= selectedPackages.length) {
      askSummary();
      return;
    }

    const pkg = selectedPackages[currentPackageIndex];
    console.log(`\nWhat type of change is this for ${pkg}?`);
    console.log('1. major (breaking changes)');
    console.log('2. minor (new features, non-breaking)');
    console.log('3. patch (bug fixes, non-breaking)');

    rl.question('> ', (answer) => {
      const num = parseInt(answer.trim(), 10);
      let bumpType;
      
      switch (num) {
        case 1:
          bumpType = 'major';
          break;
        case 2:
          bumpType = 'minor';
          break;
        case 3:
          bumpType = 'patch';
          break;
        default:
          console.log('Invalid option. Please try again.');
          askBumpType();
          return;
      }

      bumpTypes[pkg] = bumpType;
      currentPackageIndex++;
      askBumpType();
    });
  };

  // Ask for summary
  const askSummary = () => {
    console.log('\nPlease provide a summary of the changes:');
    rl.question('> ', (summary) => {
      if (!summary.trim()) {
        console.log('Summary cannot be empty. Please try again.');
        askSummary();
        return;
      }

      // Create changeset file
      createChangeset(selectedPackages, bumpTypes, summary);
      rl.close();
    });
  };

  // Create the changeset file
  const createChangeset = (packages, bumpTypes, summary) => {
    const changesetDir = path.join(__dirname, '..', '.changeset');
    
    if (!fs.existsSync(changesetDir)) {
      fs.mkdirSync(changesetDir, { recursive: true });
    }

    // Generate a random ID for the changeset
    const id = Math.random().toString(36).substring(2, 8);
    const filename = `${id}.md`;
    const filepath = path.join(changesetDir, filename);

    // Create the changeset content
    let content = '---\n';
    packages.forEach(pkg => {
      content += `"${pkg}": ${bumpTypes[pkg]}\n`;
    });
    content += '---\n\n';
    content += summary;

    // Write the changeset file
    fs.writeFileSync(filepath, content);

    console.log(`\nChangeset created at .changeset/${filename}`);
    console.log('Remember to commit this file along with your changes.');
  };

  askBumpType();
});