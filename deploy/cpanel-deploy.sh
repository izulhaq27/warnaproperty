#!/usr/bin/env bash

set -e

cd "$(dirname "$0")/.."

echo ">> Pulling the latest source..."
git pull --ff-only origin "${DEPLOY_BRANCH:-main}"

echo ">> Installing PHP dependencies..."
composer install --no-dev --optimize-autoloader --no-interaction

echo ">> Installing and building frontend assets..."
npm ci
npm run build

echo ">> Preparing Laravel directories..."
mkdir -p storage/app/public
mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views
mkdir -p storage/logs bootstrap/cache public/build
chmod -R ug+rwX storage bootstrap/cache

echo ">> Linking public media storage..."
php artisan storage:link --force

echo ">> Running database migrations..."
php artisan migrate --force

echo ">> Refreshing Laravel caches..."
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan optimize

echo ">> Deployment finished."
