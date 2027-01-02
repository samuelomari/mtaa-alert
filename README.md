# MtaaAlert

> Community infrastructure reporting and follow-up. Make local problems visible, help residents track progress, and give maintainers a structured record of issues that need attention.

![Status](https://img.shields.io/badge/status-development-orange)
![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20JavaScript-61DAFB)
![Backend](https://img.shields.io/badge/backend-Node.js%20%2B%20Express-339933)
![Database](https://img.shields.io/badge/database-PostgreSQL-4169E1)

MtaaAlert is an independent community reporting project initially scoped around Nairobi. It is not an official county-government service and does not represent or guarantee action by a public authority.

## Contents
- Project overview
- Screenshots
- Features and current functionality
- Report lifecycle
- Architecture
- Database model
- Technology stack
- Local installation
- Environment variables
- API reference
- Android application
- Security and privacy
- Known limitations
- Roadmap

## Project overview

Residents often notice local infrastructure issues but have no simple shared place to record them and follow their progress. MtaaAlert provides a structured reporting flow and a public-facing list of submitted reports.

Supported categories:
- ROAD — road damage and potholes
- DRAINAGE — blocked drains and drainage issues
- STREETLIGHT — broken streetlights
- WASTE — waste collection issues
- WATER — water infrastructure issues
- OTHER — other community infrastructure issues

## Screenshots

**Genuine runtime screenshots are not yet committed.** The app has not yet been launched in a verified browser or Android emulator during this workflow. This README deliberately does not present mockups as real screenshots.

| Screen | Status |
|---|---|
| Landing page and sign-in | Pending first runtime capture |
| Registration form | Pending first runtime capture |
| Submit a community report | Pending first runtime capture |
| Community report feed | Pending first runtime capture |
| Report status/history | Pending first runtime capture |
| Android app on a test device | Pending Android build |

See [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md) for the capture checklist. When the app is running, save genuine captures under docs/screenshots/ and embed them here using repository-relative Markdown image paths. Remove personal details and tokens before committing screenshots.

## Features and current functionality

### Account registration and sign-in
- Residents can create an account with name, email and password.
- API validation requires a password of at least eight characters.
- Passwords are hashed using bcrypt before storage.
- Sign-in returns a JWT with a 12-hour expiry.
- The frontend stores the session token and user details in browser local storage.
- Sign-out clears the stored session.

Public registration creates the default resident role. The database also supports admin and maintainer roles; privileged accounts must be provisioned by a trusted operator. Users cannot select privileged roles during public registration.

### Create a report
An authenticated resident can submit:
- Category
- Short title
- Description
- Area or nearby public landmark

The current form displays optional latitude and longitude inputs, but the current API does not persist those coordinates. The supported report submission fields are category, title, description and area.

### Community report feed
- Displays recent community reports.
- Each item shows category, title, description, area, reporter name, status and creation time.
- The API supports category, status and text-search query parameters.
- Results are ordered newest first and limited to 100 records.
- The frontend refreshes the list after a successful submission.

### Status management and history API
The backend supports status changes by authorised admin and maintainer users. Each update records the previous status, new status, actor, optional note and timestamp in report_status_history.

Supported lifecycle values:
- SUBMITTED
- UNDER_REVIEW
- ASSIGNED
- IN_PROGRESS
- RESOLVED
- REJECTED

The API exposes a report-history endpoint. A full status-management interface and history timeline are not yet present in the current frontend.

### API safety controls
- Helmet security headers
- Configurable CORS origins
- JSON request body size limit
- Express rate limiting
- JWT authentication middleware
- Role checks for privileged status changes
- Parameterised SQL queries

## Report lifecycle

A typical report progresses from SUBMITTED to UNDER_REVIEW, ASSIGNED, IN_PROGRESS and RESOLVED. A report may also be marked REJECTED. Every status change made through the status endpoint is recorded in the history table.

## Architecture

The React and JavaScript frontend communicates with a Node.js and Express REST API using JSON over HTTP. The API authenticates users with JWTs and reads/writes data in PostgreSQL. The database stores users, reports and report status history.

## Database model

The database has three core entities:

| Entity | Purpose |
|---|---|
| users | Resident, admin and maintainer accounts |
| reports | Infrastructure reports submitted by users |
| report_status_history | Audit trail of report status changes |

Relationships:
- One user can submit many reports.
- One user can make many status changes.
- One report can have many status-history records.

The authoritative schema is [backend/sql/schema.sql](backend/sql/schema.sql).

## Repository structure

- backend/sql/schema.sql — PostgreSQL tables and indexes
- backend/src/config/ — database connection and schema setup
- backend/src/controllers/ — authentication and report logic
- backend/src/middleware/ — JWT authentication and role checks
- backend/src/routes/ — REST API routes
- frontend/src/components/ — report form and report list
- frontend/src/services/ — API client
- frontend/src/App.jsx — main React application
- docs/ — product, deployment and screenshot documentation
- android/ — Android build guidance

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React 18, JavaScript, Vite |
| Styling | CSS |
| API | Node.js, Express |
| Database | PostgreSQL 16 |
| Authentication | JWT, bcryptjs |
| API protection | Helmet, CORS, express-rate-limit |
| Android packaging | Capacitor 7; native project still to be generated |
| Local database | Docker Compose |

This repository uses JavaScript and JSX, not TypeScript.

## Local installation

### Requirements
- Node.js 20 or newer and npm
- Docker Engine with Docker Compose, or a local PostgreSQL 16 instance
- Git

### 1. Clone
    git clone https://github.com/samuelomari/mtaa-alert.git
    cd mtaa-alert

### 2. Configure backend
    cd backend
    cp .env.example .env
    npm install

Edit backend/.env and set a long, random JWT_SECRET. The example database URL matches the included local Compose database.

### 3. Start PostgreSQL and initialise schema

From the repository root:
    docker compose up -d db

Then from backend/:
    npm run db:init
    npm run dev

The API listens on port 5000 by default. Health check: GET http://localhost:5000/api/health

### 4. Start frontend

In another terminal:
    cd frontend
    cp .env.example .env
    npm install
    npm run dev

Vite normally serves the frontend at http://localhost:5173.

### 5. Production build check
    cd frontend
    npm run build
    npm run preview

The frontend API URL must point to a reachable backend. A phone or emulator cannot use its own localhost address to reach the development computer's API. Use a reachable development-network address or deployed HTTPS API.

## Environment variables

### Backend: backend/.env

| Variable | Purpose | Local example |
|---|---|---|
| PORT | API listening port | 5000 |
| DATABASE_URL | PostgreSQL connection string | postgres://postgres:postgres@localhost:5432/mtaa_alert |
| JWT_SECRET | Secret used to sign JWTs | Unique, long random value |
| CLIENT_ORIGIN | Allowed frontend origin(s), comma-separated | http://localhost:5173 |

### Frontend: frontend/.env

| Variable | Purpose | Local example |
|---|---|---|
| VITE_API_URL | API base URL | http://localhost:5000/api |

Never commit real secrets, production credentials or personal data.

## API reference

Base path: /api

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /health | Public | API health check |
| POST | /auth/register | Public | Create resident account |
| POST | /auth/login | Public | Sign in and receive JWT |
| GET | /reports | Public | List reports |
| POST | /reports | Authenticated | Submit report |
| GET | /reports/:id/history | Public | Read status history |
| PATCH | /reports/:id/status | Admin or maintainer | Update report status |

Optional list query parameters: category, status and search.

Authenticated requests use an Authorization: Bearer YOUR_JWT header.

Example report body:
    {
      "category": "ROAD",
      "title": "Pothole near public landmark",
      "description": "A pothole is affecting traffic.",
      "area": "Named public area, Nairobi"
    }

## Android application

The frontend includes Capacitor dependencies and a JavaScript configuration. The native Android project has not yet been generated or validated.

See [android/README.md](android/README.md). Before testing on a device:
1. Deploy the API to HTTPS or make it reachable on the test network.
2. Set VITE_API_URL to that API URL.
3. Build the frontend and run the Capacitor Android setup and sync commands.
4. Test registration, login, report submission, feed loading and error handling.
5. Verify the interface on a physical Android device.

## Security and privacy
- Use approximate public areas or public landmarks; do not publish private home addresses.
- Avoid collecting personal information that is not needed to handle a report.
- Keep production secrets outside Git.
- Use HTTPS for deployed API traffic.
- Restrict admin and maintainer accounts to trusted operators.
- Review submissions for abuse or personally identifying information before public launch.
- MtaaAlert is independent and is not an official county service.

## Known limitations
This is an active development project, not a production-certified public service.
- No production backend hosting or production database is configured.
- No automated test suite or end-to-end test evidence is currently included.
- The frontend does not yet expose the admin/maintainer status-management interface or a full history timeline.
- Latitude and longitude controls are visible in the form, but the API does not currently save those values.
- Attachments, push notifications, maps and geospatial search are not implemented.
- No verified Android APK/AAB has been built.

## Roadmap
- [ ] Add tests for authentication, report creation, filters and status transitions.
- [ ] Build a role-protected maintainer dashboard.
- [ ] Add a report status-history timeline.
- [ ] Decide whether to implement coordinate capture and map display with clear user consent.
- [ ] Add moderation and abuse-reporting workflows.
- [ ] Deploy the API and database with backups, monitoring and HTTPS.
- [ ] Generate and test the Capacitor Android project.
- [ ] Capture genuine desktop and Android screenshots.
- [ ] Complete accessibility, privacy and security review before public release.

## Contributing
1. Fork the repository and create a focused feature branch.
2. Keep changes in JavaScript/JSX unless a documented platform requirement makes another language necessary.
3. Add or update tests when changing API behaviour.
4. Never commit credentials, private addresses or real user reports.
5. Open a pull request describing the change and how it was tested.

## Maintainer
Samuel Omari — [@samuelomari](https://github.com/samuelomari)

---
Project status: Development. Current functionality is described from repository source; roadmap items are not yet implemented.
