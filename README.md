# Superstore Analytics Dashboard

A full-stack analytics dashboard for the Sample Superstore dataset. The project combines a FastAPI backend with a React + TypeScript frontend to visualize sales, profit, customers, products, regional performance, discount behavior, and filtered business insights.

## Features

- One-page business intelligence dashboard
- Sales KPI cards for sales, profit, orders, margin, and average order value
- Monthly sales trend chart
- Regional performance chart
- Category breakdown chart
- Discount vs profit scatter plot
- Top products table with sales, profit, quantity ordered, unit price, and order count
- Top customers table
- Key insights panel generated from dashboard data
- Global filters for:
  - latest date
  - exact date
  - date range
  - region
  - category
- Dataset-aware date bounds so users cannot select dates outside the available dataset range
- Production mode where FastAPI serves both the API and the built React frontend
- Docker support for production and Docker Compose support for dev

## Tech Stack

Backend:

- Python
- FastAPI
- Pandas
- PyArrow
- Pytest
- FastAPI TestClient

Frontend:

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React
- Vitest
- React Testing Library

## Project Structure

```txt
backend/
  app/
    api/
    core/
    data/
    schemas/
    services/
    static/
  tests/
  requirements.txt

frontend/
  src/
    api/
    components/
    content/
    hooks/
    layouts/
    pages/
    styles/
    types/
    utils/
  package.json

database/
  superstore.parquet
  raw/

scripts/
  superstore.sh

Dockerfile
docker-compose.yml
docker-compose.dev.yml
Makefile
```

## Prerequisites

- Python 3.9+
- Node.js 22+
- npm
- Docker, optional

## Local Development

Install backend dependencies:

```bash
python -m pip install -r backend/requirements.txt
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

Start both backend and frontend together:

```bash
make dev
```

Or run the script directly:

```bash
./scripts/superstore.sh dev
```

Development URLs:

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API docs: http://localhost:8000/docs

## Production Build Without Docker

Build the React frontend and copy it into the FastAPI static directory:

```bash
make build-static
```

Then start the single production server:

```bash
make prod
```

This serves:

- Frontend: http://localhost:8000
- API: http://localhost:8000/sales/kpis, `/products/top`, etc.
- API docs: http://localhost:8000/docs

## Docker

Build and run the production container:

```bash
make docker-up
```

Or use Docker Compose directly:

```bash
docker compose up --build
```

The production Docker image builds the frontend first, copies the compiled files into `backend/app/static`, and starts FastAPI on port `8000`.

Production URL:

```txt
http://localhost:8000
```

## Docker Development

To run backend and frontend as separate development containers:

```bash
make docker-dev
```

This uses `docker-compose.dev.yml` and exposes:

- Backend: http://localhost:8000
- Frontend: http://localhost:5173

## Scripts

The main helper script is:

```bash
./scripts/superstore.sh
```

Available commands:

```bash
./scripts/superstore.sh dev
./scripts/superstore.sh build-static
./scripts/superstore.sh prod
./scripts/superstore.sh test
```

Make aliases:

```bash
make dev
make build-static
make prod
make test
make docker-up
make docker-dev
```

## API Overview

Sales:

- `GET /sales/kpis`
- `GET /sales/trends/monthly`
- `GET /sales/discount-profit`

Products:

- `GET /products/top`
- `GET /products/categories`

Customers:

- `GET /customers/top`

Regions:

- `GET /regions/sales`

Dataset:

- `GET /dataset/info`
- `GET /dataset/filters`

Supported analytics query parameters:

```txt
date=YYYY-MM-DD
start_date=YYYY-MM-DD
end_date=YYYY-MM-DD
region=West
category=Technology
```

The frontend loads `GET /dataset/filters` to discover:

- minimum order date
- maximum order date
- available regions
- available categories

The date inputs use those min/max values, and the frontend clamps manually entered dates to stay inside the dataset range.

## Testing

Run backend tests, frontend tests, and the frontend production build:

```bash
make test
```

Manual commands:

```bash
python -m pytest backend/tests
cd frontend
npm test
npm run build
```

Current automated coverage includes:

- data transformation and validation tests
- analytics service unit tests
- FastAPI route smoke tests
- frontend API mapping/client tests
- dashboard filter component tests

## Frontend Architecture Notes

User-facing copy lives in:

```txt
frontend/src/content/en.json
```

Shared Tailwind class tokens live in:

```txt
frontend/src/styles/theme.ts
```

Frontend tests live outside the production source tree:

```txt
frontend/test/
```

The API layer and frontend types are strongly typed:

```txt
frontend/src/api/
frontend/src/types/
```

## Production Static Hosting

The production flow is:

1. Build frontend with Vite.
2. Copy `frontend/dist` into `backend/app/static`.
3. Start FastAPI.
4. FastAPI serves API routes and falls back to `index.html` for frontend routes.

This allows the whole app to run from one server on port `8000`.

## Submission Notes

Before packaging or submitting the project, exclude generated local artifacts such as:

```txt
env/
frontend/node_modules/
frontend/dist/
backend/app/static/
__pycache__/
.pytest_cache/
*.tsbuildinfo
```

The repository includes `.dockerignore` entries for these paths so Docker builds stay focused on source files.
