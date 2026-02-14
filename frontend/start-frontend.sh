#!/bin/bash

# Change directory to frontend if it exists (i.e., if run from root)
if [ -d "frontend" ]; then
  cd frontend
fi

# Install dependencies if node_modules is missing
if [ ! -d "node_modules" ]; then
  echo "node_modules not found. Installing dependencies..."
  npm install
fi

# Start the development server
npm run dev
