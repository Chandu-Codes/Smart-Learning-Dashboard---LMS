#!/bin/bash

# Auto-push script for mernstack project

echo "Adding all files..."
git add .

# Use the provided message, or a default one if none provided
message=${1:-"Auto push update"}

echo "Committing with message: '$message'"
git commit -m "$message"

echo "Pushing to GitHub..."
git push origin main

echo "Done!"
