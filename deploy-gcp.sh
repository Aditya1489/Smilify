#!/bin/bash
set -e

# Load current environment variables from .env
if [ -f backend/.env ]; then
    set -a
    source backend/.env
    set +a
fi

# Ensure critical variables are set
if [ -z "$PROJECT_ID" ]; then
    echo "❌ Error: PROJECT_ID is not set in backend/.env"
    exit 1
fi

echo "🚀 Starting Full-Stack Deployment to GCP (Project: $PROJECT_ID)..."

# 1. Enable APIs
echo "Enabling necessary GCP APIs..."
gcloud services enable run.googleapis.com \
                       containerregistry.googleapis.com \
                       cloudbuild.googleapis.com \
                       sqladmin.googleapis.com \
                       storage.googleapis.com --project $PROJECT_ID

# 2. Build and Deploy Backend
echo "Building and Deploying Backend..."
gcloud builds submit --tag gcr.io/$PROJECT_ID/smileyfy-backend ./backend --project $PROJECT_ID

gcloud run deploy smileyfy-backend \
    --image gcr.io/$PROJECT_ID/smileyfy-backend \
    --platform managed \
    --region ${REGION:-us-central1} \
    --allow-unauthenticated \
    --add-cloudsql-instances $INSTANCE_CONNECTION_NAME \
    --set-env-vars "GCS_BUCKET_NAME=$GCS_BUCKET_NAME" \
    --set-env-vars "GEMINI_API_KEY=$GEMINI_API_KEY" \
    --set-env-vars "INSTANCE_CONNECTION_NAME=$INSTANCE_CONNECTION_NAME" \
    --set-env-vars "DB_USER=$DB_USER" \
    --set-env-vars "DB_PASS=$DB_PASS" \
    --set-env-vars "DB_NAME=$DB_NAME" \
    --project $PROJECT_ID

# Get Backend URL
BACKEND_URL=$(gcloud run services describe smileyfy-backend --platform managed --region ${REGION:-us-central1} --format 'value(status.url)' --project $PROJECT_ID)
echo "✅ Backend Live at: $BACKEND_URL"

# 3. Build and Deploy Frontend
echo "Building and Deploying Frontend..."
# Use cloudbuild.yaml to pass the substitution to the docker build-arg
gcloud builds submit ./frontend --config ./frontend/cloudbuild.yaml \
    --substitutions _VITE_API_URL=$BACKEND_URL --project $PROJECT_ID

# Note: The frontend Dockerfile must use ARG VITE_API_URL and Cloud Build needs to pass it.
# However, gcloud builds submit --substitutions is the easiest way.
# Let's adjust the Frontend build to use the substitution.

gcloud run deploy smileyfy-frontend \
    --image gcr.io/$PROJECT_ID/smileyfy-frontend \
    --platform managed \
    --region ${REGION:-us-central1} \
    --allow-unauthenticated \
    --project $PROJECT_ID

# Get Frontend URL
FRONTEND_URL=$(gcloud run services describe smileyfy-frontend --platform managed --region ${REGION:-us-central1} --format 'value(status.url)' --project $PROJECT_ID)

echo ""
echo "🎉 DEPLOYMENT COMPLETE!"
echo "--------------------------------------"
echo "🌐 Frontend URL: $FRONTEND_URL"
echo "⚙️  Backend URL: $BACKEND_URL"
echo "--------------------------------------"
