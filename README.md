<p align="center">
  <img src="src/assets/synapse-logo.png" alt="Synapse Logo" width="120" />
</p>

<h1 align="center">SYNAPSE — Enterprise Intelligence Platform</h1>

<p align="center">
  <strong>Unified Signals. Real-Time Decisions.</strong><br/>
  AI-powered business analytics that fuses workforce, customer, financial, and operational data into one intelligent command center.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Recharts-2.15-FF6384?logo=chart.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white" />
</p>

---

## 📸 Preview

<p align="center">
  <img src="src/assets/forecast-hero.png" alt="Dashboard Preview" width="700" />
</p>

---

## 🧠 About

**Synapse** is a full-featured enterprise analytics platform that transforms fragmented business signals into clear, actionable intelligence. It combines multi-domain KPI tracking, AI-powered insights, what-if scenario simulation, and real-time alerting — all within a polished, glassmorphic dark-themed UI.

Built as a production-grade React SPA with a service-oriented architecture, role-based access control, and persistent state management.

---

## ✨ Key Features

### 📊 Executive Dashboard
- **Enterprise Pulse Score** — Composite health metric fusing 4 business domains with weighted formula
- **Pulse Score Decomposition** — Drill into Workforce (25%), Customer (30%), Financial (25%), and Operational (20%) contributions
- **Multi-chart Visualizations** — Revenue trends, sentiment analysis, risk assessment, KPI summaries
- **Compare Mode** — Toggle previous-period overlays on all charts
- **Executive View** — Simplified view for C-suite stakeholders

### 🤖 AI Intelligence
- **AI Insight Hub** — Categorized AI-generated insights (Critical, Warning, Opportunity, Info) with recommended actions
- **AI Insight Panel** — Persistent sidebar with real-time insight feed
- **Command Center** — Unified search across metrics, actions, reports, and navigation (Ctrl+K)

### 🔮 Scenario Simulation
- **What-If Engine** — Adjust workforce cost, marketing spend, retention rate, and operational efficiency sliders
- **Projected Impact** — Real-time pulse score, revenue impact, and risk variation projections
- **Scenario History** — Save, load, compare, and delete simulation scenarios (localStorage persistence)
- **Forecast Charts** — 12-month revenue projection with confidence bands

### 🔔 Smart Alerting System
- **AI-triggered Alerts** — Anomaly detection, trend spikes, threshold breaches
- **Severity Levels** — Critical, High, Medium, Low with color-coded badges
- **Status Management** — Active/Resolved/Reopened lifecycle with timestamps
- **Recommended Actions** — Each alert includes suggested response actions

### 📈 Performance Scorecard
- **Department Rankings** — KPI scores, pulse contributions, risk exposure
- **Trend Indicators** — Up/down/stable trends per department
- **Department Filtering** — Global filter via AppContext

### 📚 Metrics Library
- **Full KPI Catalog** — All tracked metrics with data sources, calculation logic, and categories
- **Category Filtering** — Core, Risk, Operations, People, Customer, Finance, Governance
- **Search** — Full-text search across metric names and descriptions

### 🔗 Data Sources & Governance
- **Connector Management** — Toggle ERP, CRM, HRMS, Finance, CSV, API integrations
- **Data Governance** — Freshness tracking (Fresh/Stale/Expired), quality scores, reliability ratings
- **Real-time Status** — Connected/Disconnected/Error states with last sync timestamps

### ⚙️ Settings & Personalization
- **Profile Management** — Name, email, role display
- **Dashboard Preferences** — Default view, animation speed, compact mode
- **Alert Configuration** — Sensitivity levels and threshold settings
- **Notification Controls** — Toggle notification preferences

### 🔐 Authentication & Authorization
- **Role-Based Access** — Admin, Analyst, Executive roles with route-level protection
- **Session Management** — 30-minute inactivity timeout with activity tracking
- **Persistent Sessions** — localStorage-based auth state
- **Protected Routes** — Role-gated page access with automatic redirects

### 📄 Report Builder
- **Metric Selection** — Pick from available KPIs for custom reports
- **Time Range** — Configurable reporting periods
- **Preview & Generate** — Report preview toggle with export action

---

## 🏗️ Architecture

```
src/
├── assets/                    # Images & static assets
├── components/
│   ├── ui/                    # shadcn/ui component library (40+ components)
│   ├── AIInsightHub.tsx       # AI insights categorized dashboard
│   ├── AIInsightPanel.tsx     # Persistent AI sidebar panel
│   ├── AnimatedCounter.tsx    # Smooth number animations with re-animation
│   ├── CommandCenter.tsx      # Ctrl+K command palette
│   ├── DrillDownModal.tsx     # KPI drill-down modal
│   ├── GlowLogo.tsx           # Animated SVG logo
│   ├── KPIComparison.tsx      # KPI comparison charts
│   ├── Navbar.tsx             # Responsive nav with search & notifications
│   ├── ProtectedRoute.tsx     # Role-based route guard
│   ├── PulseDecomposition.tsx # Pulse score breakdown modal
│   ├── PulseGauge.tsx         # Animated circular gauge
│   └── ReportBuilder.tsx      # Custom report configuration modal
├── context/
│   ├── AppContext.tsx          # Global app state (view, filters, connectors)
│   └── AuthContext.tsx         # Authentication state & session management
├── data/
│   ├── alertData.json          # Alert definitions & templates
│   ├── domainData.json         # Domain KPI configurations
│   ├── forecastData.json       # Forecast & trend data
│   ├── pulseData.json          # Pulse score domain data
│   └── simulationData.json    # Simulation defaults & slider configs
├── hooks/
│   ├── use-mobile.tsx          # Responsive breakpoint hook
│   └── use-toast.ts            # Toast notification hook
├── lib/
│   └── utils.ts                # Utility functions (cn, etc.)
├── pages/
│   ├── Alerts.tsx              # Alert management with status lifecycle
│   ├── Dashboard.tsx           # Main analytics dashboard
│   ├── DataSources.tsx         # Data connector management
│   ├── ForgotPassword.tsx      # Password recovery
│   ├── Landing.tsx             # Public landing page
│   ├── Login.tsx               # Authentication
│   ├── MetricsLibrary.tsx      # KPI catalog & search
│   ├── NotFound.tsx            # 404 page
│   ├── Scorecard.tsx           # Department performance rankings
│   ├── Settings.tsx            # User preferences
│   ├── Signup.tsx              # Registration with role selection
│   └── Simulation.tsx          # What-if scenario engine
├── services/
│   ├── AlertService.ts         # Alert CRUD with localStorage persistence
│   ├── AuthService.ts          # Login/signup/session management
│   ├── DataService.ts          # Data fetching for all dashboard modules
│   ├── PulseEngine.ts          # Weighted pulse score computation
│   └── SimulationService.ts    # Scenario compute, save, compare, delete
└── test/
    ├── example.test.ts          # Test examples
    └── setup.ts                 # Vitest test setup
```

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18.3 + TypeScript 5.8 |
| **Build Tool** | Vite 5.4 (SWC) |
| **Styling** | Tailwind CSS 3.4 + tailwindcss-animate |
| **UI Components** | shadcn/ui + Radix UI primitives |
| **Charts** | Recharts 2.15 |
| **Animations** | Framer Motion 12 |
| **Routing** | React Router DOM 6.30 |
| **Forms** | React Hook Form + Zod validation |
| **State** | React Context API + localStorage |
| **Icons** | Lucide React |
| **Notifications** | Sonner toast library |
| **Testing** | Vitest + Testing Library + jsdom |
| **Linting** | ESLint 9 + typescript-eslint |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm**, **yarn**, or **bun**

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/synapse-analytics.git
cd synapse-analytics

# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Production build |
| `npm run build:dev` | Development build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |

---

## 🔑 Demo Credentials

The platform uses localStorage-based authentication. You can create any account via the **Sign Up** page with one of these roles:

| Role | Access Level |
|------|-------------|
| **Admin** | Full access to all pages and settings |
| **Analyst** | Dashboard, Alerts, Simulation, Metrics, Scorecard, Data Sources |
| **Executive** | Dashboard, Scorecard, Settings (executive-focused views) |

---

## 📐 Design System

- **Theme**: Dark glassmorphic UI with gradient accents
- **Typography**: Orbitron (display headings) + Inter (body text)
- **Color Palette**: Deep navy backgrounds with electric blue, cyan, and emerald accents
- **Effects**: Glassmorphism cards, glow borders, gradient text, animated gauges
- **Responsive**: Fully responsive with mobile-optimized navigation and layouts

---

## 🧮 Pulse Score Formula

The Enterprise Pulse Score is a composite metric calculated as:

$$\text{Pulse} = (0.25 \times W) + (0.30 \times C) + (0.25 \times F) + (0.20 \times O)$$

Where:
- **W** = Workforce Sentiment Score
- **C** = Customer Health Score
- **F** = Financial Stability Score
- **O** = Operational Efficiency Score

Risk levels are derived from the composite score:

| Score Range | Risk Level |
|------------|------------|
| ≥ 80 | Low |
| 60–79 | Medium |
| 40–59 | High |
| < 40 | Critical |

---

## 📂 Service Layer

All data flows through dedicated service modules that simulate API calls with realistic delays, making it trivial to swap in real backend endpoints:

| Service | Responsibility |
|---------|---------------|
| **PulseEngine** | Core scoring algorithm with domain weight computation |
| **DataService** | Centralized data provider for all dashboard modules |
| **AlertService** | Alert lifecycle management with localStorage persistence |
| **SimulationService** | Scenario engine with save/load/compare/delete |
| **AuthService** | Authentication with session timeout tracking |

### Context Providers

| Provider | Manages |
|----------|---------|
| **AuthContext** | User state, login/logout, role checking, session timeout |
| **AppContext** | Timeframe, department filter, compare mode, connector states, report config |

### Code Splitting

All page components are lazy-loaded via `React.lazy()` + `Suspense` for optimal bundle splitting.

---

## 🗺️ Routes

| Path | Page | Auth | Roles |
|------|------|------|-------|
| `/` | Landing | Public | — |
| `/login` | Login | Public | — |
| `/signup` | Sign Up | Public | — |
| `/forgot-password` | Forgot Password | Public | — |
| `/dashboard` | Dashboard | Protected | All |
| `/alerts` | Alerts | Protected | Admin, Analyst |
| `/simulation` | Simulation | Protected | Admin, Analyst |
| `/scorecard` | Scorecard | Protected | All |
| `/metrics` | Metrics Library | Protected | Admin, Analyst |
| `/data-sources` | Data Sources | Protected | Admin |
| `/settings` | Settings | Protected | All |

---

## 🛠️ Development

### Adding a New Page

1. Create the page component in `src/pages/`
2. Add the lazy import in `src/App.tsx`
3. Add the route with `ProtectedRoute` wrapper and allowed roles
4. Add navigation link in `src/components/Navbar.tsx`

### Adding a New Service

1. Create the service in `src/services/`
2. Add corresponding data file in `src/data/` if needed
3. Import and use in page/component with async `.then()` or `await` pattern

### Connecting a Real Backend

Each service method mirrors a REST API pattern (comments indicate the equivalent endpoint). To connect a real backend:

1. Replace `delay()` + local logic with `fetch()` / `axios` calls
2. Update `AuthService` to use JWT tokens
3. Remove localStorage fallbacks in `AlertService` and `SimulationService`

---

## 📄 License

This project is for educational and portfolio purposes.

---

<p align="center">
  <strong>Built with ❤️ using React, TypeScript, and Tailwind CSS</strong>
</p>
