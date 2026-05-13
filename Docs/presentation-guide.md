# Superstore Analytics Dashboard Presentation Guide
## 1. Opening

Hi, this is my Superstore Analytics Dashboard submission.

The brief was to produce a set of visualised insights from a Superstore sales dataset, using any software stack. I treated it as a software engineering assessment rather than only a charting exercise, so the goal was to build something that is functional, stable, testable, and easy to explain in an interview.

The final application is a full-stack dashboard. The backend loads and validates the Superstore dataset, exposes analytics endpoints through FastAPI, and the frontend consumes those endpoints with a React and TypeScript interface.

At a high level, the app helps answer questions like:

- How much did the store sell?
- How profitable were those sales?
- Which regions, categories, products, and customers are performing best?
- Are discounts helping sales, or creating loss-making orders?
- How do these answers change when I filter by date, region, or category?

## 2. Thought Process

My thought process was to separate the work into three layers.

First, the data layer. I wanted the dataset to be loaded from a reliable format, transformed into expected types, and validated before any analytics calculations run. This is why the backend has a loader, transformer, and validator.

Second, the analytics layer. Instead of writing all calculations directly inside API routes, I split the calculations into services: sales, products, customers, and regional performance. That keeps each service focused and easier to test.

Third, the presentation layer. The React frontend is split into dashboard sections: KPI cards, charts, tables, filters, and insights. Each section is responsible for presenting one business question clearly.

One important improvement I made near the end was progressive section loading. Originally, the frontend waited for every API request to finish before showing anything. I changed that so each section displays as soon as its own API request completes. For example, if the KPI endpoint finishes first, the KPI cards render immediately while slower charts or tables can stay in their own loading state.

## 3. Technology Choices

Backend:

- Python
- FastAPI
- Pandas
- PyArrow / Parquet
- Pytest

Frontend:

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Vitest
- React Testing Library

I chose FastAPI because it is lightweight, typed, quick to build with, and has automatic API docs. I chose Pandas because this is an analytics-style dataset, and Pandas is a natural fit for loading, transforming, and validating tabular data. On the frontend, React and TypeScript make it easier to build reusable dashboard sections with safer API contracts.

## 4. Project Structure Walkthrough

The project is organized into a backend, frontend, database folder, scripts, Docker files, tests, and documentation.

```txt
backend/
  app/
    api/
    core/
    data/
    schemas/
    services/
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
  test/
  package.json

database/
  raw/
  superstore.parquet

scripts/
  superstore.sh

Docs/
  presentation-guide.md

Dockerfile
docker-compose.yml
docker-compose.dev.yml
Makefile
README.md
```

### Backend Structure

`backend/app/data/` contains the data pipeline:

- `loader.py` loads the dataset and caches it.
- `transformer.py` converts dates and numeric fields into proper types.
- `validator.py` checks for required columns, null values in critical fields, and invalid numeric values.

`backend/app/services/` contains the analytics logic:

- `sales_service.py` calculates KPIs, monthly sales trend, and discount/profit points.
- `product_service.py` calculates top products and category breakdown.
- `customer_service.py` calculates top customers.
- `regional_service.py` calculates regional sales performance.
- `base_service.py` provides shared filtering logic.

`backend/app/api/` contains FastAPI routes and query parameter handling. The API supports filters like:

```txt
date=YYYY-MM-DD
start_date=YYYY-MM-DD
end_date=YYYY-MM-DD
region=West
category=Technology
```

### Frontend Structure

`frontend/src/api/` contains the frontend API client and dashboard API methods.

`frontend/src/hooks/` contains state management hooks, including:

- date filter state
- dataset filter options
- dashboard data loading

`frontend/src/components/` contains reusable UI sections:

- charts
- filters
- KPI cards
- tables
- insights panel
- shared UI panels and state blocks

`frontend/src/pages/DashboardPage.tsx` brings the full dashboard together.

`frontend/src/content/en.json` keeps user-facing copy in one place.

`frontend/src/styles/theme.ts` centralizes Tailwind class tokens so the UI stays consistent.

`frontend/test/` contains frontend tests outside the production source tree.

## 5. Running And Testing The Project

The main commands are exposed through the Makefile.

To run the full test suite and frontend build:

```bash
make test
```

That command runs:

- backend Pytest tests
- frontend Vitest tests
- frontend production build

Current verification:

- Backend tests: 24 passing
- Frontend tests: 8 passing
- Production frontend build: passing

There is also Docker support:

```bash
make docker-up
```

And for development:

```bash
make dev
```

## 6. UI Walkthrough

When the dashboard opens, the first thing shown is the title, the current date scope, the filter controls, and then the dashboard sections.

The default date mode is latest date. This means the dashboard starts by showing the latest order date in the dataset. The user can switch to an exact date or a date range.

The available filters are:

- Date mode: latest date, exact date, or date range
- Region
- Category

The frontend loads the dataset bounds from the backend, so the date inputs know the minimum and maximum dates available in the dataset. This prevents the user from selecting dates outside the dataset range.

When I apply filters, the same dashboard updates, but every metric is recalculated for the selected date, region, and category.

## 7. KPI Cards

The KPI row gives the fastest summary of business performance.

### Total Sales

Total Sales is the sum of all sales for the selected filter scope.

This answers: how much revenue did the store generate?

It is useful because it gives a quick view of commercial volume, but it should not be interpreted alone. High sales can still be bad if profit is low or negative.

### Profit

Profit is the total profit for the selected records.

This answers: after the cost of goods, how much value did the store actually keep?

This is one of the most important business metrics because a product, region, or category can have strong sales but weak or negative profit.

### Orders

Orders counts the number of unique orders in the selected scope.

This answers: how much transaction activity happened?

It helps separate sales growth caused by more orders from sales growth caused by larger order values.

### Margin

Margin is calculated as:

```txt
profit / sales * 100
```

This answers: what percentage of sales became profit?

It is useful because it normalizes profitability. A region with lower sales may still be operationally healthier if its margin is stronger.

### Average Order Value

Average Order Value is calculated as:

```txt
total sales / number of orders
```

This answers: on average, how much does each order contribute in revenue?

It helps identify whether the business is driven by many smaller orders or fewer larger orders.

## 8. Sales Trend

The Sales Trend chart shows sales over time, grouped by month.

This is useful because it shows whether revenue is rising, falling, seasonal, or inconsistent over the selected period.

For example, if I select a full quarter or full year, I can quickly see whether sales are concentrated in one month or spread consistently. If I filter by category, the trend becomes category-specific, which helps compare business lines such as Furniture, Office Supplies, and Technology.

## 9. Regional Performance

The Regional Performance chart compares sales and profit by region.

This answers:

- Which region sells the most?
- Which region is most profitable?
- Are there regions where sales are strong but profit is weak?

This is useful for business planning. For example, if the West region has strong sales and strong profit, it may be a healthy region to invest in. If another region has sales but weak profit, the business may need to look at discounts, shipping costs, product mix, or operational issues.

## 10. Category Breakdown

The Category Breakdown chart compares sales and profit across product categories.

This answers:

- Which category drives the most sales?
- Which category contributes the most profit?
- Are any categories selling well but producing low profit?

This is useful because not all revenue is equal. A category can be popular but less profitable, especially if it requires heavy discounting.

## 11. Key Insights

The Key Insights panel turns dashboard data into short written summaries.

It currently highlights:

- whether profit margin is healthy, thin, or negative
- the leading region by sales
- the leading category by sales
- the leading product by sales
- whether discounted order lines are associated with losses

This section is useful because it helps a user understand the dashboard faster without reading every chart manually. It also makes the application feel more like an analytics product rather than just a collection of charts.

## 12. Discount vs Profit

The Discount vs Profit scatter plot shows the relationship between discount level and profit.

Each point represents an order line. The x-axis is discount, and the y-axis is profit.

This answers:

- At what discount levels do orders start becoming unprofitable?
- Are discounts helping volume but damaging margin?
- Are there specific products or categories where discounts are risky?

This is one of the most useful business charts in the dashboard because discounting is a common reason for high sales but low profit. If many points with higher discounts fall below zero profit, it suggests the business should review discount strategy.

## 13. Top Products

The Top Products table shows the highest-selling products for the selected filter scope.

For each product it shows:

- sales
- profit
- quantity ordered
- unit price
- order count

This answers:

- Which products are driving revenue?
- Are the top-selling products also profitable?
- Are products selling because of high volume, high unit price, or both?

This helps with product strategy, inventory planning, and identifying products that deserve more attention.

## 14. Top Customers

The Top Customers table shows the customers with the highest sales in the selected scope.

For each customer it shows:

- customer ID
- customer name
- sales
- profit
- order count

This answers:

- Which customers contribute the most revenue?
- Are high-value customers profitable?
- Which customers might be important for retention?

This is useful for customer relationship management and sales prioritization.

## 15. Filter Example To Explain In The Video

A good walkthrough example is:

1. Start on the default latest date view.
2. Explain that it shows the latest available order date.
3. Switch to Date Range.
4. Choose a wider range, such as a quarter or year.
5. Apply the filter.
6. Point out that every dashboard section recalculates for that selected scope.
7. Then filter by a region, such as West.
8. Explain that the metrics now answer: how did the West region perform during this selected period?
9. Then filter by category, such as Technology.
10. Explain that the dashboard is now narrowed to Technology sales in that region and date scope.

The key point is that the filters let the user move from a broad business view into a more specific diagnosis.

## 16. Progressive Loading Explanation

One engineering detail worth mentioning is progressive loading.

Each dashboard section calls its own API endpoint and has its own loading state. That means the UI does not wait for the slowest request before showing any data.

For example:

- KPI cards can appear as soon as `/sales/kpis` finishes.
- The sales trend can appear when `/sales/trends/monthly` finishes.
- The top products table can keep loading independently if `/products/top` is slower.

This improves perceived performance and makes the dashboard feel more responsive.

## 17. Stability And Error Handling

The backend validates the dataset before serving analytics. It checks for:

- required columns
- null values in critical fields
- negative sales or quantity values

The frontend has loading states, empty states, and an error state with a retry action.

The API client also supports request cancellation. If the user changes filters quickly, previous requests can be aborted so stale responses do not overwrite newer state.

## 18. Testing Strategy

The backend tests cover:

- data transformation
- validation failures
- dataset repository caching
- service calculations
- query parameter validation
- API route smoke tests

The frontend tests cover:

- API query mapping
- API client behavior
- filter component behavior

The goal was not only to test individual functions, but to cover the main risks:

- incorrect calculations
- invalid filter handling
- broken API shape
- broken frontend query generation
- broken filter interactions

## 19. Known Tradeoffs And Improvements

There are a few improvements I would make with more time.

First, I would add Playwright end-to-end tests. That would let me test the actual browser workflow: open the dashboard, apply filters, and confirm that sections update.

Second, I would add linting and formatting tools, such as Ruff and Black for Python, and ESLint and Prettier for the frontend.

Third, I would add CI so that every push runs `make test`.

Fourth, for a much larger dataset, I would move more aggregation work into vectorized Pandas operations or DuckDB instead of iterating through Python records. The current approach is fine for this dataset, especially with caching, but I would scale it differently for millions of rows.

Fifth, I would consider changing the default view from latest order date to latest month or latest quarter, because the latest date can sometimes make charts look sparse.

## 20. Closing

To summarize, this application meets the brief by producing visual insights from the Superstore dataset, but it also demonstrates the engineering concerns behind a dashboard product:

- data loading and validation
- API design
- typed frontend integration
- reusable UI components
- filtering
- testing
- Dockerized deployment
- progressive loading
- clear business interpretation

The main value of the dashboard is that it lets a user quickly move from summary performance to deeper diagnosis: which regions are performing, which categories and products drive sales, whether profit margins are healthy, and whether discounting is creating losses.

That is the core story I would present in the assessment.

