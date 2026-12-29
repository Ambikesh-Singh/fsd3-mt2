# Campus Lost & Found Portal

A small campus portal for reporting lost or found belongings and keeping track of what happens next. It has a React frontend and an Express API backed by MongoDB.

## What it includes
- Dashboard counts for all reports, lost items, found items, open reports and returned items.
- A report form with the fields required in the practical brief.
- Browse, search by item name, and filter by report type and category.
- Individual item details, status updates and delete option.
- REST API validation and clear error responses.

## Run locally

### 1. Requirements
Install Node.js (18 or newer) and have a MongoDB database available. You can use a local MongoDB server or MongoDB Atlas.

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
```
Set `MONGODB_URI` in `.env` to your connection string. The default database name in the example is `CampusLostFoundDB`.

```bash
npm run dev
```
The API starts at `http://localhost:5000`.

### 3. Frontend
Open another terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/items` | Create a report |
| GET | `/api/items` | List reports (supports `search`, `reportType`, `category`) |
| GET | `/api/items/:id` | Get one report |
| PUT | `/api/items/:id` | Update report details or status |
| DELETE | `/api/items/:id` | Delete a report |
| GET | `/api/dashboard` | Get dashboard totals |

## Notes
- New reports start with the status `Open`.
- Valid statuses are `Open`, `Claimed` and `Returned`.
- Do not commit `.env`, MongoDB credentials or `node_modules`.
- The footer on the frontend displays the student's name and roll number as requested in the practical brief.
