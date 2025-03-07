#!/bin/bash

# Enable error handling
set -e
set -o pipefail

# Step 1: Generate changelog (without creating the tag)
echo "Generating changelog..."
npx semantic-release --no-ci --dry-run > changelog_raw.txt 2>&1

# Check if semantic-release encountered an issue
if [ $? -ne 0 ]; then
    echo "Warning: semantic-release encountered an issue during changelog generation. Continuing to the next step..."
else
    echo "Changelog generated and saved to changelog.txt"
fi

# Step 2: Filter file
# Remove lines that start with "["
echo "Removing lines starting with '['..."
grep -vE "^\[" changelog_raw.txt > changelog.txt

# Verify the result
if [ ! -f changelog.txt ]; then
    echo "Filtering failed. changelog.txt is missing."
    exit 1
fi

# Remove the raw changelog file
rm -f changelog_raw.txt
echo "Changelog filtered and saved to changelog.txt"

# Step 3: Commit changes
echo "Committing changes..."
git add changelog.txt
git commit -m "chore: update changelog"
git push origin release/prod

# Step 4: Run semantic-release to create and push tag
echo "Running semantic-release to create and push tag..."
npx semantic-release --no-ci

# Check if semantic-release encountered an issue
if [ $? -ne 0 ]; then
    echo "Error: semantic-release encountered an issue during tagging. Exiting script."
    exit 1
fi

# Remove the CHANGELOG.md file
rm -f CHANGELOG.md
echo "Script completed successfully."
