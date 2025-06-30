#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Set up Git commit message template
try {
  console.log('Setting up Git commit message template...');
  execSync('git config --local commit.template .gitmessage', { stdio: 'inherit' });
  console.log('Git commit message template set up successfully');
} catch (error) {
  console.error('Failed to set up Git commit message template:', error.message);
}

// Create .git/hooks directory if it doesn't exist
const hooksDir = path.join(__dirname, '..', '.git', 'hooks');
if (!fs.existsSync(hooksDir)) {
  console.log('Creating .git/hooks directory...');
  fs.mkdirSync(hooksDir, { recursive: true });
}

// Create pre-commit hook
const preCommitHookPath = path.join(hooksDir, 'pre-commit');
console.log('Creating pre-commit hook...');
fs.writeFileSync(
  preCommitHookPath,
  `#!/bin/sh
# Pre-commit hook to run linting and formatting

# Stash any changes not being committed
git stash -q --keep-index

# Run linting
echo "Running linting..."
npm run lint || { echo "Linting failed. Please fix the errors before committing."; git stash pop -q; exit 1; }

# Run formatting
echo "Running formatting..."
npm run format || { echo "Formatting failed. Please fix the errors before committing."; git stash pop -q; exit 1; }

# Re-add formatted files to staging
git add -u

# Restore stashed changes
git stash pop -q

exit 0
`,
  { mode: 0o755 }
);
console.log('Pre-commit hook created successfully');

// Create commit-msg hook for Changesets
const commitMsgHookPath = path.join(hooksDir, 'commit-msg');
console.log('Creating commit-msg hook...');
fs.writeFileSync(
  commitMsgHookPath,
  `#!/bin/sh
# Commit message hook to check for Changesets

# Check if this is a merge commit
if git rev-parse -q --verify MERGE_HEAD; then
  exit 0
fi

# Check if this is a revert commit
if grep -q "^Revert " "$1"; then
  exit 0
fi

# Check if a changeset file is being committed
if git diff --cached --name-only | grep -q "^\\.changeset/.*\\.md$"; then
  exit 0
fi

# Check if package.json or other important files are being modified
if git diff --cached --name-only | grep -q "package\\.json$\\|tsconfig\\.json$\\|src/"; then
  echo "⚠️  Warning: You're modifying code but haven't included a changeset."
  echo "If this change should trigger a version bump, please run 'npm run changeset'."
  echo "Otherwise, you can ignore this warning."
  echo ""
fi

exit 0
`,
  { mode: 0o755 }
);
console.log('Commit-msg hook created successfully');

console.log('\nGit hooks setup complete! 🎉');
console.log('These hooks will help ensure code quality and proper versioning.');
console.log('You can bypass them if needed with git commit --no-verify');