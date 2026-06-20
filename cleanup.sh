#!/bin/bash

# BioVax Frontend API Integration - Cleanup Script
# Removes all legacy First Fintech code and prepares for production

echo "🧹 Starting cleanup of legacy code..."

# Backup current directory
BACKUP_DIR="$(pwd)/_legacy_backup_$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"
echo "📦 Creating backup in: $BACKUP_DIR"

# Remove old views
echo "🗑️  Removing old views..."
[ -f "src/views/LoginView.vue" ] && mv src/views/LoginView.vue "$BACKUP_DIR/" && echo "  ✓ LoginView.vue"
[ -f "src/views/RegisterView.vue" ] && mv src/views/RegisterView.vue "$BACKUP_DIR/" && echo "  ✓ RegisterView.vue"
[ -f "src/views/ProfileView.vue" ] && mv src/views/ProfileView.vue "$BACKUP_DIR/" && echo "  ✓ ProfileView.vue"
[ -f "src/views/DashboardView.vue" ] && mv src/views/DashboardView.vue "$BACKUP_DIR/" && echo "  ✓ DashboardView.vue"
[ -f "src/views/ServicesView.vue" ] && mv src/views/ServicesView.vue "$BACKUP_DIR/" && echo "  ✓ ServicesView.vue"
[ -f "src/views/SubscriptionsView.vue" ] && mv src/views/SubscriptionsView.vue "$BACKUP_DIR/" && echo "  ✓ SubscriptionsView.vue"

# Remove old API files
echo "🗑️  Removing old API files..."
[ -f "src/api/auth.js" ] && mv src/api/auth.js "$BACKUP_DIR/" && echo "  ✓ auth.js"
[ -f "src/api/services.js" ] && mv src/api/services.js "$BACKUP_DIR/" && echo "  ✓ services.js"
[ -f "src/api/subscriptions.js" ] && mv src/api/subscriptions.js "$BACKUP_DIR/" && echo "  ✓ subscriptions.js"
[ -f "src/api/axios.js" ] && mv src/api/axios.js "$BACKUP_DIR/" && echo "  ✓ axios.js (old)"

# Remove old stores
echo "🗑️  Removing old stores..."
[ -f "src/stores/authStore.js" ] && mv src/stores/authStore.js "$BACKUP_DIR/" && echo "  ✓ authStore.js"
[ -f "src/stores/serviceStore.js" ] && mv src/stores/serviceStore.js "$BACKUP_DIR/" && echo "  ✓ serviceStore.js"
[ -f "src/stores/subscriptionStore.js" ] && mv src/stores/subscriptionStore.js "$BACKUP_DIR/" && echo "  ✓ subscriptionStore.js"
[ -d "src/stores/plugins" ] && mv src/stores/plugins "$BACKUP_DIR/" && echo "  ✓ plugins directory"

# Remove old components
echo "🗑️  Removing old components..."
[ -f "src/components/AppButton.vue" ] && mv src/components/AppButton.vue "$BACKUP_DIR/" && echo "  ✓ AppButton.vue"
[ -f "src/components/AppInput.vue" ] && mv src/components/AppInput.vue "$BACKUP_DIR/" && echo "  ✓ AppInput.vue"
[ -f "src/components/ConfirmDialog.vue" ] && mv src/components/ConfirmDialog.vue "$BACKUP_DIR/" && echo "  ✓ ConfirmDialog.vue"
[ -f "src/components/Navbar.vue" ] && mv src/components/Navbar.vue "$BACKUP_DIR/" && echo "  ✓ Navbar.vue"
[ -f "src/components/ServiceCard.vue" ] && mv src/components/ServiceCard.vue "$BACKUP_DIR/" && echo "  ✓ ServiceCard.vue"
[ -f "src/components/Toast.vue" ] && mv src/components/Toast.vue "$BACKUP_DIR/" && echo "  ✓ Toast.vue"

# Remove old validators
echo "🗑️  Removing old validators..."
[ -f "src/utils/validators.js" ] && mv src/utils/validators.js "$BACKUP_DIR/" && echo "  ✓ validators.js"

# Create .env.local
echo "📝 Creating .env.local..."
if [ ! -f ".env.local" ]; then
  cat > .env.local << 'EOF'
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=BioVax Intelligence
VITE_ENV=development
VITE_ENABLE_ANALYTICS=false
EOF
  echo "  ✓ .env.local created"
else
  echo "  ℹ️  .env.local already exists"
fi

echo ""
echo "✅ Cleanup complete!"
echo "📦 Legacy files backed up to: $BACKUP_DIR"
echo ""
echo "📋 Next steps:"
echo "  1. Update src/router/index.js with new routes"
echo "  2. Add auth guard to protected routes"
echo "  3. Remove old imports from App.vue"
echo "  4. Test: npm run dev"
echo "  5. Type check: npm run type-check"
echo "  6. Build: npm run build"
