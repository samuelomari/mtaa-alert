# MtaaAlert

A community infrastructure reporting and tracking platform. Residents can report potholes, blocked drains, broken streetlights, waste collection and water infrastructure issues, then follow status updates.

## Stack
- React + JavaScript + Vite
- Node.js + Express REST API
- PostgreSQL
- JWT authentication and bcrypt password hashing

## Local setup
1. Copy `backend/.env.example` to `backend/.env` and set a strong `JWT_SECRET`.
2. Start PostgreSQL with `docker compose up -d db`.
3. In `backend`, run `npm install`, then `npm run db:init`, then `npm run dev`.
4. In `frontend`, run `npm install` and `npm run dev`.

The initial scope is Nairobi. Use public landmarks or approximate areas rather than private home addresses. MtaaAlert is an independent community platform, not an official county service. Public registration creates resident accounts; privileged roles must be provisioned by a trusted operator directly in the database.