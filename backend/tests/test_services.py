from datetime import date

import pandas as pd

from app.services.analytics_service import AnalyticsService
from app.services.customer_service import CustomerService
from app.services.dashboard_service import DashboardService
from app.services.product_service import ProductService
from app.services.regional_service import RegionalService
from app.services.sales_service import SalesService


class FakeRepository:
    def __init__(self, records):
        self._records = records
        self._cache = pd.DataFrame(
            {
                "Order ID": [record.order_id for record in records],
                "Sales": [record.sales for record in records],
                "Profit": [record.profit for record in records],
            }
        )
        self.clear_count = 0

    def get_dataset(self):
        return self._cache

    def get_records(self):
        return self._records

    def get_metadata(self):
        return {"rows": len(self._records)}

    def clear_cache(self):
        self.clear_count += 1
        self._cache = None


def test_sales_service_calculates_kpis_and_monthly_trend(sample_records):
    service = SalesService(FakeRepository(sample_records))

    filters = {
        "start_date": date(2024, 1, 1),
        "end_date": date(2024, 12, 31),
    }

    assert service.get_kpis(**filters) == {
        "total_sales": 350.00,
        "total_profit": 65.00,
        "total_orders": 2,
        "average_order_value": 175.00,
        "profit_margin": 18.57,
    }
    assert service.get_monthly_sales_trend(**filters) == [
        {"month": "2024-01", "sales": 150.00},
        {"month": "2024-02", "sales": 200.00},
    ]


def test_services_default_to_latest_order_date(sample_records):
    service = SalesService(FakeRepository(sample_records))

    assert service.get_kpis() == {
        "total_sales": 200.00,
        "total_profit": 50.00,
        "total_orders": 1,
        "average_order_value": 200.00,
        "profit_margin": 25.00,
    }
    assert service.get_monthly_sales_trend() == [
        {"month": "2024-02", "sales": 200.00},
    ]


def test_services_can_filter_to_exact_order_date(sample_records):
    service = SalesService(FakeRepository(sample_records))

    assert service.get_kpis(
        target_date=date(2024, 1, 15),
    ) == {
        "total_sales": 150.00,
        "total_profit": 15.00,
        "total_orders": 1,
        "average_order_value": 150.00,
        "profit_margin": 10.00,
    }


def test_services_can_filter_by_region_and_category(sample_records):
    service = SalesService(FakeRepository(sample_records))

    assert service.get_kpis(
        start_date=date(2024, 1, 1),
        end_date=date(2024, 12, 31),
        region="East",
        category="Furniture",
    ) == {
        "total_sales": 100.00,
        "total_profit": 20.00,
        "total_orders": 1,
        "average_order_value": 100.00,
        "profit_margin": 20.00,
    }


def test_sales_service_returns_discount_profit_points(sample_records):
    service = SalesService(FakeRepository(sample_records))

    assert service.get_discount_profit_points(
        target_date=date(2024, 1, 15),
        region="East",
    ) == [
        {
            "discount": 0.1,
            "profit": 20.0,
            "sales": 100.0,
            "quantity": 2,
            "product": "Ergo Chair",
            "category": "Furniture",
            "region": "East",
        },
        {
            "discount": 0.0,
            "profit": -5.0,
            "sales": 50.0,
            "quantity": 5,
            "product": "Binder Pack",
            "category": "Office Supplies",
            "region": "East",
        },
    ]


def test_product_service_groups_and_sorts_products_and_categories(sample_records):
    service = ProductService(FakeRepository(sample_records))
    filters = {
        "start_date": date(2024, 1, 1),
        "end_date": date(2024, 12, 31),
    }

    assert service.get_top_products(
        limit=1,
        **filters,
    ) == [
        {
            "product": "Ergo Chair",
            "sales": 300.00,
            "profit": 70.00,
            "quantity": 3,
            "unit_price": 100.00,
            "orders": 2,
        }
    ]
    assert service.get_sales_by_category(
        **filters,
    ) == [
        {
            "category": "Furniture",
            "sales": 300.00,
            "profit": 70.00,
        },
        {
            "category": "Office Supplies",
            "sales": 50.00,
            "profit": -5.00,
        },
    ]


def test_customer_service_groups_customers_and_counts_unique_orders(sample_records):
    service = CustomerService(FakeRepository(sample_records))

    assert service.get_top_customers(
        start_date=date(2024, 1, 1),
        end_date=date(2024, 12, 31),
    ) == [
        {
            "customer_id": "C-001",
            "customer_name": "Ada Lovelace",
            "sales": 150.00,
            "profit": 15.00,
            "orders": 1,
        },
        {
            "customer_id": "C-002",
            "customer_name": "Grace Hopper",
            "sales": 200.00,
            "profit": 50.00,
            "orders": 1,
        },
    ][::-1]


def test_regional_service_groups_regions_and_sorts_by_sales(sample_records):
    service = RegionalService(FakeRepository(sample_records))

    assert service.get_sales_by_region(
        start_date=date(2024, 1, 1),
        end_date=date(2024, 12, 31),
    ) == [
        {
            "region": "West",
            "sales": 200.00,
            "profit": 50.00,
            "orders": 1,
        },
        {
            "region": "East",
            "sales": 150.00,
            "profit": 15.00,
            "orders": 1,
        },
    ]


def test_analytics_service_combines_core_dashboard_calculations(sample_records):
    service = AnalyticsService(FakeRepository(sample_records))
    summary = service.get_dataset_summary(
        start_date=date(2024, 1, 1),
        end_date=date(2024, 12, 31),
    )

    assert summary["kpis"]["total_customers"] == 2
    assert summary["monthly_sales_trend"] == [
        {"date": "2024-01", "sales": 150.00},
        {"date": "2024-02", "sales": 200.00},
    ]
    assert summary["top_products"][0]["product"] == "Ergo Chair"
    assert summary["sales_by_region"][0]["region"] == "West"


def test_dashboard_service_aggregates_specialized_services(sample_records):
    repository = FakeRepository(sample_records)
    service = DashboardService(
        sales_service=SalesService(repository),
        product_service=ProductService(repository),
        customer_service=CustomerService(repository),
        regional_service=RegionalService(repository),
    )

    dashboard = service.get_dashboard_data(
        start_date=date(2024, 1, 1),
        end_date=date(2024, 12, 31),
    )

    assert set(dashboard) == {
        "kpis",
        "monthly_sales_trend",
        "top_products",
        "sales_by_category",
        "top_customers",
        "sales_by_region",
    }
    assert dashboard["kpis"]["total_orders"] == 2
    assert len(dashboard["top_products"]) == 2
    assert dashboard["sales_by_region"][0]["region"] == "West"
