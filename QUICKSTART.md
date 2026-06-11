# Quick Start Guide - BioVax Intelligence Dashboard

## 🚀 Get Running in 5 Minutes

### Prerequisites
- Node.js 16+ (check with `node --version`)
- npm (comes with Node.js)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Environment Variables
```bash
cp .env.example .env.local
# Edit .env.local with your API endpoint if needed
```

### Step 3: Start Development Server
```bash
npm run dev
```

The dashboard opens at `http://localhost:5173`

## 📊 What You'll See

- **Overview Tab**: Key metrics, charts, and alerts
- **Vaccine Availability**: Regional distribution map
- **Coverage Trends**: Uptake rates over time
- **Demographics**: Age group vaccination breakdown
- **Alerts Feed**: Real-time system alerts
- **Data Tables**: User queries and vaccine inventory

## 🎨 Customization Quick Tips

### Change Dashboard Colors
Edit `src/composables/useCharts.ts` and update the `COLORS` object

### Modify Metrics Display
Edit `src/views/DashboardPage.vue` and the metric cards

### Add New Chart
1. Create in `src/components/dashboard/DashboardCharts.vue`
2. Add data fetching in `useDashboard()`
3. Add composable configuration in `useCharts()`

## 📚 Key Files Reference

| File | Purpose |
|------|---------|
| `src/views/DashboardPage.vue` | Main dashboard page |
| `src/stores/dashboard.store.ts` | Dashboard state |
| `src/services/dashboard.service.ts` | API integration |
| `src/composables/useDashboard.ts` | Dashboard logic |
| `tailwind.config.js` | Styling configuration |

## 🔧 Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run type-check      # Check TypeScript errors

# Production
npm run build           # Build for production
npm run preview         # Preview production build

# Debugging
npm run dev             # Check console for errors
```

## 💡 Using Mock Data

The app uses mock data by default. Real API integration requires:

1. Set `VITE_API_URL` in `.env.local`
2. Implement API endpoints matching service expectations
3. Update types if response structure differs

## 🎯 Next: Connect Real APIs

To connect real vaccine data:

1. **Update Dashboard Service**
   ```typescript
   // src/services/dashboard.service.ts
   const API_BASE_URL = import.meta.env.VITE_API_URL
   ```

2. **Implement API Endpoints**
   - GET `/api/dashboard/metrics`
   - GET `/api/dashboard/charts/{type}`
   - GET `/api/dashboard/regional`
   - GET `/api/alerts`

3. **Test with Real Data**
   ```bash
   npm run dev
   ```

## ⚠️ Troubleshooting

**Port 5173 already in use?**
```bash
npm run dev -- --port 5174
```

**npm install fails?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors?**
```bash
npm run type-check
```

## 📖 Full Documentation

See `BIOVAX_SETUP.md` for complete documentation, architecture details, and advanced customization.

---

**Happy Developing! 🎉**
