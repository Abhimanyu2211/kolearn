#!/bin/bash
# ============================================================
# KORISTU WEBSITE - ONE-COMMAND DEPLOY SCRIPT
# ============================================================
# Usage: ./deploy.sh
# Pulls latest from GitHub, builds, and deploys to AWS
# ============================================================

set -e

# ---- CONFIG ----
PEM_FILE="Koristu_main.pem"
AWS_USER="ubuntu"
AWS_HOST="43.205.85.113"
REMOTE_REPO="/home/ubuntu/koristu-website"
WEB_ROOT="/var/www/koristu"
DEPLOY_KEY="~/.ssh/koristu_deploy_key"
GIT_SSH="GIT_SSH_COMMAND='ssh -i $DEPLOY_KEY -o StrictHostKeyChecking=no'"

SSH_CMD="ssh -i $PEM_FILE -o StrictHostKeyChecking=no $AWS_USER@$AWS_HOST"

echo "🚀 Deploying koristu.app..."

# Step 1: Push local changes to GitHub
echo "📤 Pushing to GitHub..."
git push origin main

# Step 2: Pull, build, and deploy on server
echo "🔄 Pulling and building on AWS..."
$SSH_CMD "cd $REMOTE_REPO && \
  $GIT_SSH git pull origin main && \
  npm install && \
  npm run build && \
  sudo rm -rf $WEB_ROOT/* && \
  sudo cp -r dist/public/* $WEB_ROOT/ && \
  sudo chown -R $AWS_USER:$AWS_USER $WEB_ROOT && \
  sudo systemctl reload nginx"

echo "✅ Deployed successfully!"
echo "🌐 https://koristu.app"
