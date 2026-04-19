# Doqourum

### A Social Coordination Layer for Human Connection

**AI Products That Matter**

---

## 🎯 What Is This?

Doqourum is a launch-ready AI product that transforms how people discover and participate in community life. It's not a prototype — it's a complete, user-facing solution deployable beyond the hackathon.

**This system applies recommendation principles to real-world human interaction, transforming how people discover and participate in social activities.**

## 🏗️ Architecture

### Three Pillars

| Pillar | Capability | Implementation |
|--------|-----------|----------------|
| **Detect** | Early loneliness identification | UCLA-3 inspired AI scoring engine |
| **Reduce Isolation** | Shared loneliness map layer | Anonymised, privacy-safe clustering |
| **Drive Change** | Tailored action plans | Progressive social exposure engine |

### Tech Stack

- **Frontend**: Next.js 16 + TypeScript + Tailwind CSS
- **Maps**: Leaflet with dark CartoDB tiles
- **Animation**: Framer Motion
- **State**: Zustand
- **Icons**: Lucide React

## 🚀 Getting Started

```bash
cd app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📱 User Journey

### 1. Landing Page
Product-launch quality homepage with clear value proposition, feature showcase, and call-to-action.

### 2. Onboarding (4 steps)
- **Name & Age** — Basic identification
- **Life Stage** — Context understanding (student, professional, retired, etc.)
- **Interests** — Activity preference mapping
- **Location** — City-level only (privacy-safe)

### 3. Social Connection Assessment
10-question UCLA-3 inspired assessment covering:
- Social connectedness
- Emotional isolation
- Behavioral patterns
- Environmental factors

Produces a **0-100 loneliness score** with risk level classification.

### 4. Results & Insights
- Visual score presentation
- Risk level classification (Low / Moderate / High / Critical)
- Contextual encouragement messages
- Constraint identification (cost, time, confidence, mobility, etc.)

### 5. Dashboard
Four integrated panels:

#### 🗺️ Connection Map
- Live map showing anonymised user clusters
- Color-coded by risk level
- Click clusters to see: "X people near you feel similarly this week"
- Privacy-safe aggregated data only

#### 📋 Action Plan
- **Immediate Action** — Low-friction activity within 7 days
- **Reach Out** — Reconnect with dormant ties
- **Explore** — Slightly higher-friction group activity
- **Backup** — Solo-friendly option
- **Support Activation** — Accountability buddies, low-pressure interactions
- **Resilience Support** — Lighter commitments, positive feedback loops

#### ✨ Recommendations
- AI-powered activity matching
- Constraint fit scoring
- Social fit scoring
- Time-of-day optimization
- Progressive difficulty scaling

#### 📡 Live Activity
- Real-time simulation of users forming groups
- Group formation status tracking
- Social proof notifications

## 🧠 AI Engine

### Scoring Algorithm
```
Score = Σ(answer × weight) / Σ(weights) → normalized to 0-100
```

Weighted multi-factor analysis with:
- Category-specific weights (emotional: 1.3-1.4x, behavioral: 1.1-1.2x)
- Inverted scoring for positive questions
- Life stage-based constraint inference

### Recommendation Engine
```
Match Score = (ConstraintFit × 0.4) + (SocialFit × 0.6) + Modifiers
```

Constraint-aware scoring considers:
- Cost sensitivity → free/low-cost activities prioritized
- Time constraints → duration limits enforced
- Social anxiety → small group preferences
- Mobility needs → accessibility filtering

### High Risk Safeguards
For scores ≥ 55 (high/critical risk):
- ✅ Default to low-stakes activities (coffee, walks, casual food)
- ✅ Max duration: 60-90 minutes
- ✅ Small groups (3-5 people)
- ❌ No "awkward structured icebreakers"
- ✅ Progressive social exposure only

### Adaptive Loop
The system updates plans based on:
- Attendance tracking
- Satisfaction ratings
- Drop-off reasons
- Adjusting friction level, group size, and activity type accordingly

## 🔒 Privacy by Design

- **Fully anonymous** — No real names stored with scores
- **Aggregated only** — Map shows clusters, never individuals
- **City-level location** — No exact coordinates stored
- **Positive framing** — Map messages are encouraging, not alarming
- **User control** — Full control over data and participation

## 🎨 Design Principles

1. **Product, not prototype** — Every screen is production-ready
2. **Experience over jargon** — Users see outcomes, not algorithms
3. **Progressive disclosure** — Don't overwhelm; unlock gradually
4. **Positive reinforcement** — Every interaction builds confidence
5. **Real-world action** — Every recommendation leads to tangible connection

## 📊 Demo Strategy

The demo simulates real users forming groups in real time:
- 35 simulated users across London
- 10 area-based clusters
- Auto-advancing event timeline
- Group formation animations
- Live activity feed

## 🌍 Scalability Vision

- **Multi-city**: Architecture supports any city with lat/lng data
- **Behavioural adaptation**: System learns from participation patterns
- **Platform integration**: Designed for Doqourum ecosystem
- **API-ready**: Scoring and recommendation engines are modular

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Theme, animations, glass morphism
│   ├── layout.tsx           # Root layout with Leaflet CSS
│   └── page.tsx             # Phase-based router
├── components/
│   ├── landing/
│   │   └── LandingPage.tsx  # Product homepage
│   ├── onboarding/
│   │   ├── OnboardingFlow.tsx   # 4-step profile setup
│   │   ├── AssessmentFlow.tsx   # 10-question assessment
│   │   └── ResultsPage.tsx      # Score & insights
│   └── dashboard/
│       ├── Dashboard.tsx            # Main dashboard with tabs
│       ├── ConnectionMap.tsx        # Leaflet map integration
│       ├── ActionPlanPanel.tsx      # Weekly action plan
│       ├── RecommendationsPanel.tsx # AI recommendations
│       └── SimulationFeed.tsx       # Real-time activity feed
└── lib/
    ├── types.ts             # TypeScript type definitions
    ├── scoring.ts           # Loneliness scoring engine
    ├── actionPlan.ts        # Action plan generation
    ├── recommendations.ts   # Recommendation engine
    ├── simulation.ts        # Demo simulation data
    └── store.ts             # Zustand global state
```

## 🏆 Why This Wins

1. **Complete product** — Not a feature demo, a deployable solution
2. **Real impact** — Addresses loneliness with measurable outcomes
3. **Technical depth** — AI scoring, constraint optimization, adaptive planning
4. **Beautiful UX** — Product-launch quality interface
5. **Doqourum aligned** — AI product maturity, scalability, user-centered design

---

## 🚀 Deployment

### Deploy to Vercel

1. **Fork or clone the repository**
   ```bash
   git clone https://github.com/Sampad18/doqourum.git
   cd doqourum
   ```

2. **Install dependencies**
   ```bash
   cd app
   npm install
   ```

3. **Deploy to Vercel**
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and configure settings
   - Click "Deploy"

### Manual Deployment

```bash
cd app
npm run build
npm start
```

### Environment Variables

No environment variables are required for the demo version. The app runs entirely client-side with simulated data.

---

**Doqourum** — *A recommendation engine for human connection.*
