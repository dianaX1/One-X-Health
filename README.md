# One-X Health

One-X Health is a small local-first health tracking experiment built with React, TypeScript, Vite, and Recharts. The currently implemented module focuses on nutrition logging, estimated daily targets, local persistence, and lightweight achievement tracking.

> **Demo status:** this repository is an experimental application, not a medical product. Nutrition targets are rough estimates and must not be treated as medical or dietary advice.

## What works

- Local demo profiles stored in the browser
- Nutrition profile and estimated calorie/macro targets
- Daily food and macro logging
- Automatic daily log rollover into a simple history summary
- Consecutive-day streak calculation
- Basic achievement badges
- Dashboard charts generated from actual local meal data
- Responsive navigation and placeholder modules for future health features

## What is intentionally not implemented

- Real authentication or accounts
- Cloud sync or a backend database
- Medical-device functionality
- Recovery, fitness, hydration, or biometric ingestion
- Third-party health integrations

The UI labels unimplemented areas rather than presenting fabricated health data.

## Privacy

The demo stores profile and nutrition data in `localStorage` in the current browser. No application backend receives this data. The avatar is loaded from DiceBear, while fonts and Tailwind's browser runtime are loaded from external CDNs, so those providers can receive ordinary web-request metadata such as IP address and user agent.

Do not enter sensitive health information into a public deployment of this demo.

## Run locally

### Requirements

- Node.js 20 or newer
- npm

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. No API key or `.env` file is required.

## Validation

```bash
npm run typecheck
npm run build
# or both:
npm run check
```

## Docker

```bash
docker build -t one-x-health .
docker run --rm -p 8080:80 one-x-health
```

Then open `http://localhost:8080`.

## Architecture

- `context/AuthContext.tsx` provides a clearly labeled local demo identity.
- `context/AppContext.tsx` owns local profile, meal, history, badge, and streak state.
- `services/nutritionLogic.ts` contains target-estimation calculations.
- `services/gamification.ts` contains streak and badge rules.
- `pages/` contains route-level UI.
- `components/` contains reusable presentation components.

## Publishing notes

Before advertising the project as production-ready, migrate Tailwind from its browser CDN to a build-time integration, add a lockfile, add automated tests for nutrition and rollover logic, choose an explicit open-source license, and complete a security/privacy review.

## Contributing

Small fixes, documentation improvements, and narrowly scoped feature proposals are welcome once the repository is public. Please avoid adding medical claims or implying that estimated targets are clinically validated.
