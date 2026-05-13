from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health_endpoint_reports_ok():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_dataset_filter_options_expose_date_bounds_and_categories():
    response = client.get("/dataset/filters")

    assert response.status_code == 200

    payload = response.json()

    assert payload["min_date"] <= payload["max_date"]
    assert "Furniture" in payload["categories"]
    assert "West" in payload["regions"]


def test_core_dashboard_routes_return_expected_shapes_for_range():
    params = {
        "start_date": "2017-11-01",
        "end_date": "2017-12-30",
    }

    kpis = client.get("/sales/kpis", params=params)
    trends = client.get("/sales/trends/monthly", params=params)
    regions = client.get("/regions/sales", params=params)
    categories = client.get("/products/categories", params=params)
    products = client.get("/products/top", params=params)
    customers = client.get("/customers/top", params=params)
    discount_profit = client.get("/sales/discount-profit", params=params)

    for response in (
        kpis,
        trends,
        regions,
        categories,
        products,
        customers,
        discount_profit,
    ):
        assert response.status_code == 200

    assert {
        "total_sales",
        "total_profit",
        "total_orders",
        "average_order_value",
        "profit_margin",
    } == set(kpis.json())
    assert {"month", "sales"} <= set(trends.json()[0])
    assert {"region", "sales", "profit", "orders"} <= set(regions.json()[0])
    assert {"category", "sales", "profit"} <= set(categories.json()[0])
    assert {"product", "sales", "profit", "quantity", "unit_price", "orders"} <= set(
        products.json()[0]
    )
    assert {"customer_id", "customer_name", "sales", "profit", "orders"} <= set(
        customers.json()[0]
    )
    assert {"discount", "profit", "sales", "quantity", "product"} <= set(
        discount_profit.json()[0]
    )


def test_api_rejects_invalid_date_ranges():
    response = client.get(
        "/sales/kpis",
        params={
            "start_date": "2017-12-30",
            "end_date": "2017-11-01",
        },
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "start_date must be before or equal to end_date"
