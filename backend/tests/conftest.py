import sys
from datetime import datetime
from pathlib import Path

import pandas as pd
import pytest

sys.path.insert(
    0,
    str(Path(__file__).resolve().parents[1]),
)

from app.schemas.dataset import SuperstoreRecord


@pytest.fixture
def sample_records():
    return [
        SuperstoreRecord(
            row_id=1,
            order_id="O-100",
            order_date=datetime(2024, 1, 15),
            ship_date=datetime(2024, 1, 18),
            ship_mode="Second Class",
            customer_id="C-001",
            customer_name="Ada Lovelace",
            segment="Consumer",
            country="United States",
            city="New York",
            state="New York",
            postal_code="10001",
            region="East",
            product_id="P-001",
            category="Furniture",
            sub_category="Chairs",
            product_name="Ergo Chair",
            sales=100.00,
            quantity=2,
            discount=0.10,
            profit=20.00,
        ),
        SuperstoreRecord(
            row_id=2,
            order_id="O-100",
            order_date=datetime(2024, 1, 15),
            ship_date=datetime(2024, 1, 18),
            ship_mode="Second Class",
            customer_id="C-001",
            customer_name="Ada Lovelace",
            segment="Consumer",
            country="United States",
            city="New York",
            state="New York",
            postal_code="10001",
            region="East",
            product_id="P-002",
            category="Office Supplies",
            sub_category="Binders",
            product_name="Binder Pack",
            sales=50.00,
            quantity=5,
            discount=0.00,
            profit=-5.00,
        ),
        SuperstoreRecord(
            row_id=3,
            order_id="O-200",
            order_date=datetime(2024, 2, 20),
            ship_date=datetime(2024, 2, 24),
            ship_mode="Standard Class",
            customer_id="C-002",
            customer_name="Grace Hopper",
            segment="Corporate",
            country="United States",
            city="Seattle",
            state="Washington",
            postal_code="98101",
            region="West",
            product_id="P-001",
            category="Furniture",
            sub_category="Chairs",
            product_name="Ergo Chair",
            sales=200.00,
            quantity=1,
            discount=0.20,
            profit=50.00,
        ),
    ]


@pytest.fixture
def sample_dataframe():
    return pd.DataFrame(
        [
            {
                "Row ID": 1,
                "Order ID": "O-100",
                "Order Date": "2024-01-15",
                "Ship Date": "2024-01-18",
                "Ship Mode": "Second Class",
                "Customer ID": "C-001",
                "Customer Name": "Ada Lovelace",
                "Segment": "Consumer",
                "Country": "United States",
                "City": "New York",
                "State": "New York",
                "Postal Code": 10001,
                "Region": "East",
                "Product ID": "P-001",
                "Category": "Furniture",
                "Sub-Category": "Chairs",
                "Product Name": "Ergo Chair",
                "Sales": "100.00",
                "Quantity": "2",
                "Discount": "0.10",
                "Profit": "20.00",
            },
            {
                "Row ID": 2,
                "Order ID": "O-200",
                "Order Date": "2024-02-20",
                "Ship Date": "2024-02-24",
                "Ship Mode": "Standard Class",
                "Customer ID": "C-002",
                "Customer Name": "Grace Hopper",
                "Segment": "Corporate",
                "Country": "United States",
                "City": "Seattle",
                "State": "Washington",
                "Postal Code": 98101,
                "Region": "West",
                "Product ID": "P-002",
                "Category": "Technology",
                "Sub-Category": "Phones",
                "Product Name": "Desk Phone",
                "Sales": "200.00",
                "Quantity": "1",
                "Discount": "0.00",
                "Profit": "50.00",
            },
        ]
    )
