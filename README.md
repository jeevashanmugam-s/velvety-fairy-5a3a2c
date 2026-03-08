# HireSmart - AI Job Portal

Modern React frontend for an AI-powered job portal experience, built with functional components, React Router, Context API, localStorage persistence, responsive design, and custom UI primitives.

## Features

- Home page with hero, search, featured companies, and conversion CTA
- Jobs page with:
  - Keyword search (title/company)
  - Filters (location, type, experience, salary range)
  - Sorting (newest, salary high to low)
  - Client-side pagination
  - Quick View modal
  - Remote/Hybrid/Onsite badges
  - Skeleton loading (simulated fetch using `setTimeout`)
  - Empty state with SVG illustration
- Job details page with:
  - Full description, responsibilities, requirements
  - Save Job action
  - Apply modal form (name, email, portfolio)
  - Similar jobs section
- Saved Jobs page with persisted bookmarks
- Applications tracker page with status management:
  - `Applied`, `Interview`, `Offer`, `Rejected`
- Profile page:
  - Resume upload UI (frontend-only)
  - Skills tags editor
- Sticky navbar with active route highlight
- Dark mode toggle with localStorage persistence
- Custom toast notification system (no external library)
- Accessibility-focused keyboard focus states

## Tech Stack

- React (JavaScript files only, no `.jsx`)
- React Router DOM
- Context API
- Plain CSS (no Tailwind)

## Folder Structure

```text
hire-smart-ai-job-portal/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── jobs/
│   │   │   ├── ApplyForm.js
│   │   │   ├── FiltersPanel.js
│   │   │   ├── JobCard.js
│   │   │   ├── JobSkeletonList.js
│   │   │   └── Pagination.js
│   │   ├── layout/
│   │   │   └── Navbar.js
│   │   └── ui/
│   │       ├── EmptyState.js
│   │       ├── Modal.js
│   │       └── ToastContainer.js
│   ├── context/
│   │   └── AppContext.js
│   ├── data/
│   │   └── jobs.js
│   ├── pages/
│   │   ├── ApplicationsPage.js
│   │   ├── HomePage.js
│   │   ├── JobDetailsPage.js
│   │   ├── JobsPage.js
│   │   ├── ProfilePage.js
│   │   └── SavedJobsPage.js
│   ├── styles/
│   │   └── global.css
│   ├── utils/
│   │   └── formatters.js
│   ├── App.js
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

## How to Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm start
```

3. Open:

```text
http://localhost:3000
```

## How to Deploy on Netlify

1. Push this project to GitHub.
2. In Netlify, select **Add new site** -> **Import an existing project**.
3. Connect your GitHub repo.
4. Use the following build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
5. Click **Deploy site**.

## Screenshots

- Home Page: _Add screenshot here_
- Jobs Page: _Add screenshot here_
- Job Details: _Add screenshot here_
- Saved / Applications / Profile: _Add screenshot here_

## Resume Bullet Points

- Built a full-featured React job portal frontend with 6 routed pages, functional components, and Context API-based global state management.
- Implemented robust client-side job discovery UX including multi-criteria filtering, sorting, pagination, quick-view modal, and skeleton loading states.
- Designed localStorage-backed persistence for saved jobs, application tracking workflow, and dark mode preferences to improve session continuity.
- Developed reusable UI infrastructure (custom modal, toast notifications, empty states, focus states) with responsive, accessibility-aware styling.
- Delivered production-ready frontend architecture with clean component separation, mock data modeling, and deployment workflow via Netlify.
