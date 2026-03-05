# HandbookBot

> Built by Hackathon Agents

## What is this?

**HandbookBot** is a Slack-native AI agent that helps HR coordinators at fast-growing companies eliminate repetitive onboarding Q&A by indexing their existing employee handbook and answering new hire 

## Solution

HR coordinators reclaim 1–2 hours per day by routing all handbook-answerable new hire questions through an AI agent, while retaining oversight through an escalation queue for questions the agent cannot confidently answer.

---

## Tech Stack

- **Framework**: React 18 + Vite
- **UI**: Tailwind CSS (via @tailwindcss/vite plugin)
- **Router**: react-router-dom v6
- **Additional Dependencies**:
  - `lucide-react` — icon library for UI elements (upload, check, alert, settings icons throughout the app)
  - `recharts` — bar chart for Gap Intelligence Dashboard showing escalation frequency per cluster
  - `clsx` — conditional className utility for dynamic Tailwind class composition
- **AI/API Strategy**: All AI processing (handbook ingestion, Q&A, escalation draft generation, gap clustering) is fully mocked with `setTimeout` delays (800ms–2500ms) to simulate realistic async behavior. Mock responses are hardcoded in `src/data/mockData.js`. No real API calls.

---

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
demo/
├── src/
│   ├── components/
│   │   ├── Badge.jsx              # Status/confidence badge chip (high/medium/low/pending)
│   │   ├── Button.jsx             # Primary, secondary, ghost button variants
│   │   ├── Card.jsx               # Surface container with optional header and shadow
│   │   ├── EmptyState.jsx         # Centered illustration + message for empty lists
│   │   ├── LoadingSpinner.jsx     # Animated spinner for async operations
│   │   ├── MessageBubble.jsx      # Slack-style chat message bubble (bot vs user)
│   │   ├── NavBar.jsx             # Top navigation with HandbookBot logo and nav links
│   │   ├── ProgressBar.jsx        # Linear progress indicator for ingestion status
│   │   └── StatusDot.jsx          # Colored dot indicator (active/inactive/processing)
│   ├── pages/
│   │   ├── SetupPage.jsx          # Handbook ingestion flow (URL input + PDF upload + progress)
│   │   ├── ChatSimPage.jsx        # Simulated Slack Q&A interface showing bot answering questions
│   │   ├── EscalationPage.jsx     # HR coordinator escalation queue with approve/edit actions
│   │   └── DashboardPage.jsx      # Gap Intelligence dashboard with cluster list and chart
│   ├── data/
│   │   └── mockData.js            # All mock: handbook metadata, conversations, escalations, gaps
│   ├── hooks/
│   │   └── useIngestion.js        # Simulates handbook ingestion progress with staged setTimeout
│   ├── utils/
│   │   └── formatters.js          # Date formatting, truncation, confidence label helpers
│   ├── context/
│   │   └── AppContext.jsx         # Global state: ingestion status, escalations, gap clusters
│   ├── App.jsx                    # Router setup with NavBar layout wrapper
│   ├── main.jsx                   # React DOM entry point
│   └── index.css                  # Tailwind base/components/utilities imports
├── index.html
├── package.json
└── vite.config.js
```

---

---

*This project was built autonomously by Hackathon Agents — an AI system that discovers problems, designs products, and builds demos without human intervention.*
