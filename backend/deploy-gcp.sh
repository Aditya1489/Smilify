#!/bin/bash

# Configuration - FILL THESE IN OR PASS AS ENVIRONMENT VARIABLES

if [ -z "$PROJECT_ID" ]; then
    echo "Error: PROJECT_ID is not set."
    exit 1
fi

echo "🚀 Starting deployment to GCP..."

# 1. Enable APIs
echo "Enabling necessary GCP APIs..."
gcloud services enable run.googleapis.com \
                       containerregistry.googleapis.com \
                       cloudbuild.googleapis.com \
                       sqladmin.googleapis.com \
                       storage.googleapis.com --project $PROJECT_ID

# 2. Build and Push Image
echo "Building and pushing Docker image to Artifact Registry..."
gcloud builds submit --tag gcr.io/$PROJECT_ID/smileyfy-backend ./backend --project $PROJECT_ID

# 3. Deploy to Cloud Run
echo "Deploying to Cloud Run..."
gcloud run deploy smileyfy-backend \
    --image gcr.io/$PROJECT_ID/smileyfy-backend \
    --platform managed \
    --region ${REGION:-us-central1} \
    --allow-unauthenticated \
    --set-env-vars "BUCKET_NAME=$BUCKET_NAME" \
    --set-env-vars "GEMINI_API_KEY=$GEMINI_API_KEY" \
    --project $PROJECT_ID

echo "✅ Deployment complete!"
