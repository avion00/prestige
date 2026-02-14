#!/bin/bash

# Prestige Academy - Build and Deploy Script
# This script builds the frontend and deploys it to production

set -e  # Exit on any error

echo "🚀 Starting build and deployment process..."

# Step 1: Build the project
echo "📦 Building the project..."
npm run build

# Step 2: Copy files to production directory
echo "📂 Deploying to production server..."
sudo cp -r dist/* /var/www/prestige.autostacks.com/

# Step 3: Set proper permissions
echo "🔐 Setting permissions..."
sudo chown -R www-data:www-data /var/www/prestige.autostacks.com/

echo "✅ Deployment completed successfully!"
echo "🌐 Your site is live at: https://prestige.autostacks.com/"
