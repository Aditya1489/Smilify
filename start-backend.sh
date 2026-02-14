#!/bin/bash

# Change directory to backend
cd backend

# Activate virtual environment
source venv/bin/activate

# Check if GEMINI_API_KEY is set
if [ -z "$GEMINI_API_KEY" ]; then
  if [ ! -f .env ] || ! grep -q "GEMINI_API_KEY" .env; then
    echo "WARNING: GEMINI_API_KEY is not set. Please set it in your environment or in backend/.env"
  fi
fi

# Start the FastAPI server
python3 main.py
