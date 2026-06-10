<div align="center">

# 🧭 SarvaGnan

### *Complete Wisdom Life Guide — Adaptive AI Lifestyle Manager*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-Powered-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

---

*An adaptive, AI-driven lifestyle manager that continuously aligns your food, body care, physical movement, mental wellness, and eco-consciousness to build a calmer, healthier version of you.*

**"Not what you should do. What works for you."**

</div>

---

## 📖 Overview

**SarvaGnan** (Sanskrit: *"Complete Knowledge"*) is a holistic lifestyle management app that leverages AI to create deeply personalized daily wellness plans across five integrated life domains. Unlike generic health apps, SarvaGnan adapts to your unique biological profile, cultural practices, and personal preferences — blending modern science with traditional Ayurvedic wisdom.

The app is designed as a **30-day adaptive journey** that continuously learns from your daily reflections, recalibrates your plan, and provides intelligent coaching aligned to your specific goals — whether it's gut health recovery, stress reduction, or sustainable living.

---

## ✨ Key Features

### 🏠 Intelligent Dashboard
- **Wellness Ring** — Real-time daily balance score visualized as an elegant circular gauge
- **Adaptive AI Insights** — Gemini-powered observations that detect patterns in your sleep, stress, nutrition, and habits
- **Focus Card** — Highlights the single most impactful task for your day
- **Streak Tracking** — Compounding consistency metrics for motivation

### 📋 Personalized Daily Planner
- **5-Domain Task System** — Daily activities across Food, Body Care, Physical, Mental, and Eco-Living
- **Smart Alternatives** — Every task comes with curated swap options (Easy / Medium / Deep) so you always have a path forward
- **Custom Logging** — Log your own alternative if none of the suggestions fit
- **Progress Gating** — Tomorrow's plan unlocks only after completing today's reflection

### 🧘 AI Wellness Coach
- **Context-Aware Chat** — Conversational AI coach that remembers your allergies, body type, and preferences
- **Memory Cards** — Persistent knowledge the coach retains about your profile (e.g., "Vata body type", "Gluten sensitivity")
- **Ayurvedic Intelligence** — Responds with traditional remedies mapped to modern nutrition science

### 📊 Progress Analytics
- **Weekly Charts** — Visual mood, sleep, and score trends over 7-day windows
- **Domain Breakdown** — Granular scoring across Food, Body Care, Physical, Mental, and Eco domains
- **Achievement System** — Milestone badges that celebrate consistency and growth

### 🪞 Daily Reflection Engine
- **Multi-Dimensional Logging** — Mood, energy, stress, water intake, sleep quality, and notes
- **Adaptive Scoring** — AI calculates a bio-feedback score based on completed tasks and self-reported data
- **Plan Recalibration** — Tomorrow's plan dynamically adjusts based on today's reflection

### 🔐 Onboarding Assessment
- **Multi-Step Wizard** — Comprehensive lifestyle profiling (diet, conditions, goals, habits, eco-commitment)
- **Breathing Analysis Orb** — Calming animated assessment screen with real-time visual feedback
- **Journey Baseline** — AI maps your initial profile to generate Day 1 foundations

---

## 🏗️ Architecture

```
SarvaGnan_core/
├── index.html                    # App entry point
├── vite.config.ts                # Vite + React + Tailwind configuration
├── tsconfig.json                 # TypeScript compiler settings
├── package.json                  # Dependencies & scripts
├── .env.example                  # Environment variable template
│
├── assets/                       # Static assets (images, icons)
│
└── src/
    ├── main.tsx                  # React DOM root renderer
    ├── App.tsx                   # Main app router & state management
    ├── types.ts                  # TypeScript type definitions
    ├── index.css                 # Global styles, theme tokens & animations
    │
    ├── mock/
    │   └── data.ts               # Mock data for demo (user, plans, insights)
    │
    └── components/
        ├── cards/
        │   ├── FocusCard.tsx      # Highlighted priority task card
        │   ├── InsightCard.tsx    # AI-generated insight display
        │   ├── MetricCard.tsx     # Compact metric stat card
        │   └── TaskCard.tsx       # Interactive task with alternatives
        │
        ├── charts/
        │   └── WellnessRing.tsx   # Circular SVG score gauge
        │
        ├── coach/
        │   ├── CoachBubble.tsx    # Chat message bubble
        │   └── CoachScreen.tsx    # Full AI coach chat interface
        │
        ├── layout/
        │   ├── Header.tsx         # App header with user info
        │   ├── BottomNav.tsx      # Mobile tab navigation bar
        │   └── FloatingCoach.tsx  # Persistent AI coach FAB button
        │
        ├── mental/
        │   └── BreathingOrb.tsx   # Animated breathing assessment orb
        │
        ├── onboarding/
        │   ├── LandingPage.tsx    # Marketing landing page
        │   ├── AuthPages.tsx      # Login, Signup & Welcome screens
        │   └── OnboardingWizard.tsx  # Multi-step lifestyle profiling
        │
        ├── profile/
        │   └── ProfilePage.tsx    # User profile & settings
        │
        ├── progress/
        │   └── ProgressPage.tsx   # Weekly analytics & achievements
        │
        └── reflection/
            └── ReflectionScreen.tsx  # Daily reflection form
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 19 | Component-based UI with hooks |
| **Language** | TypeScript 5.8 | Type-safe development |
| **Build Tool** | Vite 6 | Lightning-fast HMR & bundling |
| **Styling** | Tailwind CSS 4 | Utility-first styling with custom theme |
| **AI Engine** | Google Gemini AI | Adaptive coaching & insight generation |
| **Animations** | Motion (Framer) | Smooth micro-interactions |
| **Icons** | Lucide React | Clean, consistent iconography |
| **Typography** | Cormorant Garamond, DM Sans, DM Mono | Premium serif + sans + monospace |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x
- A **Gemini API Key** (optional, for AI features) — [Get one here](https://ai.google.dev/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/gnanendramunagapaka/SarvaGnan_Core.git
   cd SarvaGnan_Core
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and add your Gemini API key:
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 3000 with HMR |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run TypeScript type checking |
| `npm run clean` | Remove build artifacts |

---

## 🎨 Design System

SarvaGnan uses a carefully curated **organic earth-toned** design palette inspired by natural wellness aesthetics:

| Token | Color | Usage |
|-------|-------|-------|
| `earth-green` | `#3D6B4F` | Primary brand, CTAs, scores |
| `earth-green-light` | `#5A8C6E` | Hover states, secondary accents |
| `earth-green-pale` | `#EEF4F0` | Soft backgrounds, badges |
| `cream` | `#FAF7F2` | App background |
| `cream-dark` | `#F2EDE3` | Borders, card separators |
| `warm-white` | `#FDFCFA` | Card backgrounds |
| `gold` | `#C4963A` | Highlights, phase labels |
| `light-brown` | `#A07850` | Labels, secondary text |
| `rose` | `#C4736A` | Alerts, warnings |
| `blue-soft` | `#6A8FAF` | Hydration, calming accents |

### Typography
- **Serif** — *Cormorant Garamond* — Headings, quotes, emphasis
- **Sans** — *DM Sans* — Body text, UI elements
- **Mono** — *DM Mono* — Metrics, labels, scores

---

## 🌿 Five Wellness Domains

| Domain | Icon | Focus Area |
|--------|------|------------|
| **Food & Nutrition** | 🌾 | Gut-soothing recipes, Ayurvedic meal planning, microbiome support |
| **Self & Body Care** | 🧴 | Chemical-free skincare, scalp care, traditional Ayurvedic grooming |
| **Physical Wellness** | 🏃 | Yoga, post-meal walks, Surya Namaskar, Vajrasana practice |
| **Mind & Rest Space** | 🧘 | Meditation, prayer, deep breathing, candlelight reflection |
| **Eco Conscious Living** | 🌍 | Plastic reduction, reusable habits, water conservation |

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow the existing TypeScript patterns and component structure
- Use the established design token system (no hard-coded colors)
- Ensure all components are modular and reusable
- Test across mobile and desktop viewports

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with 🧡 for holistic wellness**

*SarvaGnan — Because true health is complete wisdom.*

</div>
