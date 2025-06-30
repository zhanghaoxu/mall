#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Check if there are any changesets
const changesetDir = path.join(__dirname, '..', '.changeset');
const changesets = fs.readdirSync(changesetDir)
  .filter(file => file.endsWith('.md') && file !== 'README.md');

if (changesets.length === 0) {
  console.error('No changesets found. Please create a changeset first with:');
  console.error('  npm run changeset');
  process.exit(1);
}

// Check if there are any uncommitted changes
try {
  execSync('git diff --quiet && git diff --cached --quiet');
} catch (error) {
  console.error('You have uncommitted changes. Please commit or stash them first.');
  process.exit(1);
}

// Run tests
console.log('Running tests...');
try {
  execSync('npm test', { stdio: 'inherit' });
} catch (error) {
  console.error('Tests failed. Please fix the failing tests before releasing.');
  process.exit(1);
}

// Build packages
console.log('Building packages...');
try {
  execSync('npm run build', { stdio: 'inherit' });
} catch (error) {
  console.error('Build failed. Please fix the build errors before releasing.');
  process.exit(1);
}

// Version packages
console.log('Versioning packages...');
try {
  execSync('npm run version', { stdio: 'inherit' });
} catch (error) {
  console.error('Versioning failed.');
  process.exit(1);
}

// Commit the version changes
console.log('Committing version changes...');
try {
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "chore(release): version packages"', { stdio: 'inherit' });
} catch (error) {
  console.error('Failed to commit version changes.');
  process.exit(1);
}

// Publish packages
console.log('Publishing packages...');
try {
  execSync('changeset publish', { stdio: 'inherit' });
} catch (error) {
  console.error('Publishing failed. You may need to set up npm authentication.');
  process.exit(1);
}

// Push changes
console.log('Pushing changes...');
try {
  execSync('git push --follow-tags', { stdio: 'inherit' });
} catch (error) {
  console.error('Failed to push changes.');
  process.exit(1);
}

console.log('\nRelease completed successfully! 🎉');
console.log('Packages have been versioned, published, and changes pushed to the repository.');