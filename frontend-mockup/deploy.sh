#!/bin/bash

# Deploy script for DSM-NTEC MMS to Firebase
echo "🔨 Building the application..."
pnpm run build

echo "🚀 Deploying to Firebase..."
firebase deploy

echo "✅ Deployment completed!"
echo "Your app should be available at: https://dms-ntec-mms.web.app"