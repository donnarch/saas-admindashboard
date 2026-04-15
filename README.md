# ⚡ Dashify — Premium SaaS Admin Dashboard

A production-grade, marketplace-ready SaaS admin dashboard built with React 18, Vite 6, Tailwind CSS v4, Framer Motion, and GSAP. Designed to feel like a $50+ template — clean architecture, smooth animations, full dark mode, and zero shortcuts.

---

## ✨ Live Features

- 🌗 **Dark / Light / System** theme with smooth 200ms transitions
- 🎞️ **Premium animations** — staggered reveals, page transitions, counter animations
- 💀 **Skeleton loaders** — shimmer loaders for every data-heavy section
- 🔐 **Protected routing** — auth-gated dashboard with redirect preservation
- 📊 **3 chart types** — Area, Bar, and Line charts with Recharts
- 👥 **Users table** — sortable columns, search, filters, pagination, delete confirm
- ⚙️ **Settings page** — profile, appearance, security, and notification toggles
- 📱 **Fully responsive** — mobile drawer sidebar, stacked layouts on small screens
- 🔔 **Notification panel** — unread count, mark all read, per-type color indicators
- 🍞 **Toast system** — success, error, warning, info with animated progress bar
- 🖱️ **Micro-interactions** — button ripple, icon hover, input focus ring, card lift
- 🌾 **Grain overlay** — subtle CSS noise texture for premium depth

---

## 🚀 Tech Stack

| Package             | Version | Purpose                        |
| ------------------- | ------- | ------------------------------ |
| `react`             | 18      | UI framework                   |
| `vite`              | 6       | Build tool                     |
| `tailwindcss`       | 4       | Utility-first styling          |
| `@tailwindcss/vite` | 4       | Vite plugin (replaces PostCSS) |
| `framer-motion`     | 11      | Component & page animations    |
| `gsap`              | 3       | Scroll animations & counters   |
| `lenis`             | 1       | Smooth scroll                  |
| `react-router-dom`  | 6       | Routing & protected routes     |
| `recharts`          | 2       | Charts & data visualization    |
| `lucide-react`      | latest  | Icons (used exclusively)       |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/               # Button, Input, Badge, Avatar, Card
│   ├── feedback/         # Toast, Tooltip, EmptyState, ErrorBoundary
│   ├── overlay/          # Modal, Dropdown
│   ├── layout/           # Layout, Navbar, Sidebar
│   └── loaders/          # Preloader, Skeleton, PageTransition
├── features/
│   ├── dashboard/        # StatCard, ActivityFeed, Dashboard page
│   ├── analytics/        # AreaChart, BarChart, LineChart, Analytics page
│   ├── users/            # UserTable, Users page, useUsers hook
│   └── settings/         # SettingsForm, ThemeToggle, Settings page
├── pages/                # Login, Register, NotFound (auth + global)
├── providers/            # ThemeProvider, ToastProvider
├── services/             # api.js (global fetch instance)
├── data/                 # users.js, analytics.js (mock data)
├── hooks/                # useLenis, useAnimatedNumber
├── config/               # navigation.js, theme.js
├── constants/            # index.js (roles, statuses, keys)
├── types/                # user.js, analytics.js (JSDoc shapes)
├── utils/animations/     # gsap.js, variants.js
├── router/               # routes.jsx, ProtectedRoute.jsx
└── styles/               # globals.css
```

---

## 🛠️ Getting Started

### Prerequisites

- **Node.js** v18 or higher — check with `node -v`
- **npm** v9 or higher — check with `npm -v`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/saas-dashboard.git

# 2. Navigate into the project
cd saas-dashboard

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 🌗 Dark Mode

Dark mode is implemented using Tailwind CSS v4 `class` strategy.

**How it works:**

1. On first visit, system preference (`prefers-color-scheme`) is detected automatically
2. User can override via the Settings page or the Navbar theme toggle
3. Choice is saved to `localStorage` and restored on next visit
4. A single `dark` class on `<html>` activates all `dark:` Tailwind classes

**Smooth transitions** are applied globally in `globals.css`:

```css
*,
*::before,
*::after {
  transition-property: background-color, border-color, color, box-shadow;
  transition-duration: 200ms;
}
```

---

## 🔌 Connecting a Real Backend

All API calls are centralized. To connect your backend:

**Step 1** — Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://your-api.com/api
```

**Step 2** — Each feature has its own service file. Replace the mock delays:

```js
// Before (mock)
async getUsers(filters) {
  await delay(700)
  return mockUsers
}

// After (real API)
async getUsers(filters) {
  return api.get('/users', { params: filters })
}
```

**Service files to update:**
| File | Replace with |
|---|---|
| `features/dashboard/services/dashboardService.js` | `api.get('/dashboard/...')` |
| `features/analytics/services/analyticsService.js` | `api.get('/analytics/...')` |
| `features/users/services/userService.js` | `api.get('/users')` |
| `features/settings/services/settingsService.js` | `api.patch('/settings/...')` |

---

## 🔐 Authentication

The project uses a simple token-based auth system ready for your backend:

- Token is stored in `localStorage` under key `dashify-token`
- `ProtectedRoute` checks for the token and redirects to `/login` if missing
- After login, the intended route is restored via `state.from`
- `api.js` automatically attaches `Authorization: Bearer <token>` to every request
- On 401 responses, token is cleared and user is redirected to `/login`

To replace with your real auth, update `pages/Login.jsx`:

```js
// Replace the simulated delay with your actual login call
const token = await authService.login(form.email, form.password);
localStorage.setItem(AUTH_TOKEN_KEY, token);
```

---

## 🎨 Customization

### Brand Color

Change the brand color across the entire app by updating the `--color-brand-*` variables in `src/styles/globals.css`:

```css
@theme {
  --color-brand-500: #6366f1; /* change this */
}
```

### Navigation Links

Add or remove sidebar links in `src/config/navigation.js`:

```js
{
  id:    'reports',
  label: 'Reports',
  path:  '/reports',
  icon:  FileBarChart, // any lucide-react icon
}
```

Then add the route in `src/router/routes.jsx`.

### Mock Data

All demo data lives in `src/data/`:

- `users.js` — mock user list
- `analytics.js` — stats, charts, activity, notifications

---

## ⚡ Performance

- All pages are **lazy loaded** via `React.lazy()` — only the current page's JS is loaded
- `Suspense` with skeleton fallbacks for every lazy-loaded route
- Lenis respects `prefers-reduced-motion` — users who prefer less motion get native scroll
- `useAnimatedNumber` also respects `prefers-reduced-motion`
- CSS-only shimmer animations (no JS) for skeleton loaders
- CSS-only grain overlay (SVG filter, no image file)
- `will-change` is not applied globally — only on actively animating elements via Framer Motion

---

## 📦 Scripts

| Script     | Command           | Description                             |
| ---------- | ----------------- | --------------------------------------- |
| Dev server | `npm run dev`     | Start Vite dev server at localhost:5173 |
| Build      | `npm run build`   | Production build to `/dist`             |
| Preview    | `npm run preview` | Preview the production build            |
| Lint       | `npm run lint`    | Run ESLint                              |

---

## 🗺️ Pages & Routes

| Route        | Page          | Auth      |
| ------------ | ------------- | --------- |
| `/login`     | Login         | Public    |
| `/register`  | Register      | Public    |
| `/`          | Dashboard     | Protected |
| `/analytics` | Analytics     | Protected |
| `/users`     | Users         | Protected |
| `/settings`  | Settings      | Protected |
| `*`          | 404 Not Found | Public    |

---

## 🧩 Key Components

### Button

```jsx
<Button
  variant="primary"
  size="md"
  loading={false}
  iconLeft={<Plus size={15} />}
>
  Create project
</Button>
```

Variants: `primary` `secondary` `ghost` `danger` `outline`
Sizes: `xs` `sm` `md` `lg` `xl`

### Input

```jsx
<Input
  label="Email"
  type="email"
  error="Invalid email address"
  iconLeft={<Mail size={15} />}
/>
```

### Modal

```jsx
<Modal open={open} onClose={() => setOpen(false)} title="Confirm action">
  <p>Are you sure?</p>
</Modal>
```

### Toast

```jsx
const toast = useToast();
toast.success("Saved!", "Your changes have been applied.");
toast.error("Failed", "Something went wrong.");
```

---

## 📄 License

MIT License — free to use for personal and commercial projects.

---

Built with React, Tailwind CSS v4, Framer Motion, and GSAP.
Designed to be clean, scalable, and ready to ship. ⚡
