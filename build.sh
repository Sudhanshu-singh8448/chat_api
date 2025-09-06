# Render.com Build Script
#!/bin/bash

echo "🚀 Starting Render build process..."

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --only=production

echo "✅ Build completed successfully!"
