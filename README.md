# Campus Notifications System

A React frontend for a campus notification service that fetches, prioritizes, and displays notifications with filtering, pagination, and a built-in logging middleware.

---

## 🔗 Live Demo

> **Live Demo:** [https://ra2311003010171.netlify.app](https://ra2311003010171.netlify.app)  
> Best viewed on desktop.

---

## Features

- **Notification Fetching** — Pulls data from the evaluation API with proper auth flow (register → token → fetch)
- **Demo Mode Fallback** — If the API is unavailable or auth fails, the app automatically loads sample notifications so all features remain testable
- **Priority Sorting** — Notifications ranked by `type_weight + recency_score` (Placement > Event > Result)
- **Filter by Type** — Chip-based filters for All / Placement / Event / Result
- **Pagination** — 6 cards per page with Prev / Next controls
- **Read / Unread State** — Toggle per card, persists within the session
- **Logging Middleware** — All key events (API calls, sorting, errors) logged via a reusable `Log()` function and posted to the evaluation logging API
- **Debug Panel** — Floating panel (bottom-right) shows live log feed with level, package, and timestamp

---

## Demo Mode

The evaluation API requires valid `clientID` and `clientSecret` credentials obtained at registration time.

If authentication fails (e.g., credentials not available, API unreachable), the app **automatically switches to demo mode** — loading a set of predefined notifications that cover all three types. All features (filtering, priority sorting, pagination, read/unread, debug panel) remain fully functional in demo mode.

---

## Screenshots

| Page | Description |
|------|-------------|
| ![All Notifications](.github/screenshots/all-notifications.png) | Home page with filter chips, cards, and pagination |
| ![Priority Inbox](.github/screenshots/priority-inbox.png) | Top 10 notifications sorted by priority score |
| ![Debug Panel](.github/screenshots/debug-panel.png) | Floating debug panel showing live log entries |

> _Add screenshots to `.github/screenshots/` after taking them._

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 (Vite) |
| UI Library | Material UI v5 |
| HTTP Client | Axios |
| Routing | React Router v6 |
| Language | JavaScript (ES2022) |

---

## Project Structure

```
notification_app_fe/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── NotificationCard.jsx # Individual notification card
│   │   └── DebugPanel.jsx      # Floating log viewer
│   ├── pages/
│   │   ├── Home.jsx            # All notifications view
│   │   └── PriorityInbox.jsx   # Top N sorted notifications
│   ├── hooks/
│   │   └── useNotifications.js # State management for fetch, filter, pagination
│   ├── services/
│   │   ├── api.js              # Notification fetch with demo fallback
│   │   └── authService.js      # Register → auth → token flow
│   ├── middleware/
│   │   └── logger.js           # Reusable Log() function + in-memory store
│   ├── utils/
│   │   ├── priority.js         # Priority scoring and sorting logic
│   │   └── demoData.js         # Fallback notifications for demo mode
│   └── config/
│       └── authConfig.js       # Auth credentials config
├── notification_system_design.md
└── README.md
```

---

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

App runs at **http://localhost:3000**

---

## Evaluation Guide

Once the app is running, the evaluator can verify each requirement:

### 1. Notification Fetching
- Click **"Fetch Notifications"** on the home page
- A loader appears, then cards populate
- If API auth fails, a subtle "Demo mode" label appears — full functionality still works

### 2. Priority Logic
- Navigate to **Priority Inbox** (top nav)
- Cards display `Priority Score: X.XXX`
- Formula shown on page: `score = type_weight + recency_bonus`
- Rank badges (#1, #2...) confirm sort order

### 3. Filters
- Use **All / Placement / Event / Result** chips to filter
- Card count updates, pagination resets to page 1

### 4. Pagination
- Use **← Prev** and **Next →** buttons
- Page indicator shows current position

### 5. Read / Unread
- Click the envelope icon on any card to toggle read state
- Read cards reduce in opacity and show a "Read" badge

### 6. Logging Middleware
- Open the **Debug Logs** panel (bottom-right corner)
- All API, auth, sorting, and interaction events are listed with level and timestamp
- Click **"Test Logging"** to fire a manual test log — verify it appears instantly

---

## Priority Score Formula

```
priority_score = type_weight + recency_score

type_weight:
  Placement → 3
  Event     → 2
  Result    → 1

recency_score: normalized 0–1 (newer = higher)
```

Sorting is O(N log N). Full explanation in [`notification_system_design.md`](./notification_system_design.md).

---

## Notes

- Read/Unread state is **session-only** (no database). Refreshing the page resets it.
- Logging posts to `POST /evaluation-service/logs`. If the API is unreachable, logs are silently dropped — they still appear in the Debug Panel.
- Auth credentials are stored in `localStorage` after first successful registration to avoid re-registering on every load.

---

<p align="center">
  Built by <strong>Shivansh Thakral</strong> &nbsp;·&nbsp; RA2311003010171
</p>
