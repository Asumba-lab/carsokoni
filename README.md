# Carsokoni — React Frontend E-commerce

A modern, fully-functional car e-commerce platform built with **React**, **Vite**, **Tailwind CSS**, and **Redux Toolkit**. Features a responsive design, advanced filtering, lazy-loaded images, shopping cart, and mock authentication.

**Live at:** http://127.0.0.1:3000/

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+) and npm installed
- Windows PowerShell

### Installation & Run

```powershell
# Navigate to project
cd C:\Users\Steve\Desktop\CarSokoni

# Install dependencies (first time only)
npm install

# Start the dev server in a new PowerShell window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npx vite"

# Wait ~4 seconds for server to start, then open in browser
Start-Process "http://127.0.0.1:3000"
```

**Note:** The dev server runs in a dedicated PowerShell window to prevent crashes. This window should stay open while you're developing. Close it when done.

### Available npm scripts

```powershell
npm run dev      # Start Vite dev server (use command above for reliable startup)
npm run build    # Build for production (creates dist/ folder)
npm run preview  # Preview production build locally
```

---

## ✨ Implemented Features

### Pages
- **Home** — Hero section, featured cars carousel, newsletter signup
- **Listings** — Grid view with search, multi-select filters, sorting, pagination (9 cars/page)
- **Car Details** — Image gallery with thumbnails, specs, Add to Cart, related cars
- **Shopping Cart** — Add/remove items, quantity control, cart total
- **Login** — Mock authentication UI with form validation
- **About** — Project info page
- **404** — Custom error page

### Core Features
- ✅ **Advanced Filtering:**
  - Brand multi-select (with visual chips)
  - Category filter (Sedan, SUV, Hatchback, Luxury)
  - Year range slider (2000–2030)
  - Price max slider (0–8M KSh)
  - Reset filter button

- ✅ **Sorting:** Newest, Oldest, Price (Low→High), Price (High→Low)

- ✅ **Search:** Debounced search by brand/model (300ms delay)

- ✅ **Pagination:** 9 items per page with prev/next controls

- ✅ **Shopping Cart:**
  - Add/remove items
  - Adjust quantities
  - Auto-calculated totals
  - Empty cart state with CTA

- ✅ **Performance:**
  - Lazy-loaded images with IntersectionObserver
  - Blurred placeholder effect while loading
  - Smooth fade-in transitions
  - React.memo for optimization

- ✅ **Responsive Design:**
  - Mobile-first (320px+)
  - Tablet (768px+)
  - Desktop (1024px+)
  - Large screens (1440px+)

### State Management (Redux)
```javascript
Store structure:
{
  cars: { items[], loading, error, filters{}, sortBy },
  cart: { items[], total, itemCount },
  user: { isAuthenticated, userInfo, loading }
}
```

### Local Data
- **20+ sample car entries** in `src/data/cars.js`
- Includes: Toyota, Nissan, Mazda, Honda, Subaru, BMW, Mercedes, Kia, Hyundai, Mitsubishi, Isuzu
- Realistic Kenyan pricing (1.5M–8M KSh)
- Specs: engine, transmission, fuel type, mileage, seating, color

---

## 📁 Project Structure

```
carsokoni/
├── index.html                    # Entry HTML
├── vite.config.js               # Vite + React plugin config
├── tailwind.config.cjs          # Tailwind configuration
├── postcss.config.cjs           # PostCSS for Tailwind
├── package.json                 # Dependencies & scripts
├── .env                         # Environment variables (port config)
├── .gitignore
├── README.md                    # This file
│
└── src/
    ├── main.jsx                 # React entry point (Redux + Router)
    ├── App.jsx                  # Route definitions
    ├── styles/
    │   └── index.css            # Tailwind + custom animations
    │
    ├── store/
    │   ├── index.js             # Redux store config
    │   └── slices/
    │       ├── carsSlice.js     # Cars state & fetchCars thunk
    │       ├── cartSlice.js     # Cart state & actions
    │       └── userSlice.js     # User state & mock login
    │
    ├── pages/
    │   ├── Home.jsx
    │   ├── Listings.jsx         # With FilterPanel, sort, pagination
    │   ├── Details.jsx
    │   ├── Cart.jsx
    │   ├── Login.jsx
    │   ├── About.jsx
    │   └── NotFound.jsx
    │
    ├── components/
    │   ├── common/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Newsletter.jsx
    │   │   ├── FilterPanel.jsx  # Multi-select filters + sliders
    │   │   ├── Pagination.jsx
    │   │   ├── LazyImage.jsx    # IntersectionObserver lazy loader
    │   │   └── LoadingSpinner.jsx
    │   ├── car/
    │   │   ├── CarCard.jsx      # Thumbnail + info
    │   │   └── Gallery.jsx      # Thumbnail selector + lazy load
    │   └── user/
    │       └── Profile.jsx
    │
    ├── data/
    │   └── cars.js              # 20+ sample car objects
    │
    └── utils/
        └── format.js            # Helper: formatKES()
```

---

## 🛠️ Development Workflow

### Making Changes

1. **Edit React files** — Vite hot-reloads automatically
2. **Update Tailwind classes** — Changes apply instantly
3. **Modify Redux slices** — Store updates reflect in real-time
4. **Adjust filters/sorting** — Test in Listings page

### Testing a Feature

Example: Testing the filter panel
```powershell
# 1. Dev server running at http://127.0.0.1:3000
# 2. Navigate to /listings
# 3. Click brand buttons (should highlight and appear as pills)
# 4. Move price slider (results update in real-time)
# 5. Select category (multi-select works)
# 6. Click pagination to see next page
```

---

## 🔧 Troubleshooting

### "Site can't be reached" or "127.0.0.1 refused to connect"

**Solution:** The dev server sometimes crashes on Windows due to config file watching. Use the **recommended startup method**:

```powershell
# Kill any stray node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Wait 2 seconds
Start-Sleep -Seconds 2

# Start Vite in a dedicated PowerShell window (recommended)
cd C:\Users\Steve\Desktop\CarSokoni
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npx vite"

# Wait ~4 seconds for server to bind
Start-Sleep -Seconds 4

# Open browser
Start-Process "http://127.0.0.1:3000"
```

### Verify port 3000 is listening

```powershell
netstat -ano | Select-String ':3000'
# Should show a line with ":3000 LISTENING"
```

### Check if Node process is running

```powershell
Get-Process node -ErrorAction SilentlyContinue | Format-Table Id,ProcessName,StartTime -AutoSize
# Should list at least one node process
```

### Test connectivity

```powershell
$test = Test-NetConnection -ComputerName 127.0.0.1 -Port 3000 -WarningAction SilentlyContinue
$test.TcpTestSucceeded  # Should be True
```

### Firewall issues

If Windows Firewall blocks the connection:
1. Open **Windows Defender Firewall** → **Allow an app through firewall**
2. Find **Node.js** or **npm** and ensure both private and public are checked
3. Restart the dev server

### Browser issues (Opera, etc.)

Some browsers restrict localhost due to proxy settings:
- Try opening `http://127.0.0.1:3000` instead of `http://localhost:3000`
- Try a different browser (Chrome, Edge, Firefox)
- Check browser proxy settings and disable if set

---

## 📦 Dependencies

### Main
- `react@^18.2.0` — UI framework
- `react-router-dom@^6.14.1` — Routing
- `@reduxjs/toolkit@^1.9.5` — State management
- `react-redux@^8.1.1` — Redux bindings for React
- `lodash.debounce@^4.0.8` — Debounced search

### Dev
- `vite@^5.1.0` — Build tool
- `@vitejs/plugin-react@^4.0.0` — React plugin
- `tailwindcss@^3.4.0` — Styling
- `postcss@^8.4.21` — CSS processing
- `autoprefixer@^10.4.14` — CSS prefixes

---

## 🎨 Styling

### Tailwind CSS
- **Utility-first** approach with custom component classes
- **Mobile-first** responsive design
- **Color palette:** primary (#0f172a), accent (#ef4444), gray scale

### Custom CSS (`src/styles/index.css`)
```css
/* Spinner animation */
@keyframes spin-slow { ... }

/* Card hover effect */
.card-hover { transform, scale, box-shadow transition }

/* Form validation */
.input-error { border-color: red }
```

---

## 🚢 Deployment

### Build for production

```powershell
npm run build
# Outputs to: dist/
```

### Deploy to Netlify / Vercel

1. Push project to GitHub
2. Connect repo to Netlify/Vercel
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy!

### Environment variables

Edit `.env` to configure:
```
VITE_PORT=3000
```

---

## 📋 Next Steps / Roadmap

### High Priority
- [ ] Dark/light theme toggle
- [ ] Wishlist functionality (add/remove from favorites)
- [ ] URL query params for shareable filters (e.g., `/listings?brand=Toyota&maxPrice=3000000`)
- [ ] Form validation on Login/Registration pages

### Medium Priority
- [ ] Product comparison tool (compare 2–3 cars side-by-side)
- [ ] Advanced filtering: mileage range, transmission type, fuel type
- [ ] Car reviews and rating system
- [ ] More realistic car images (CDN integration)

### Lower Priority
- [ ] Unit tests (React Testing Library)
- [ ] E2E tests (Cypress/Playwright)
- [ ] Analytics integration
- [ ] Backend API integration (replace mock data)

---

## 📝 Notes

- **Tailwind:** PostCSS automatically processes `@tailwind` directives in `src/styles/index.css`
- **Vulnerabilities:** Run `npm audit` to review; most are in dev dependencies
- **Performance:** Images use IntersectionObserver for lazy loading; consider CDN for production
- **API:** Currently uses local `src/data/cars.js`. Easy to swap for a real REST/GraphQL API

---

## 👤 Author & License

Built as a hackathon-style e-commerce frontend project. Feel free to fork, modify, and deploy!

---

## 📞 Support

If you encounter issues:
1. Check troubleshooting section above
2. Verify all dependencies are installed: `npm install`
3. Clear node_modules and reinstall if needed: `rm -r node_modules; npm install`
4. Restart the dev server using the recommended startup method