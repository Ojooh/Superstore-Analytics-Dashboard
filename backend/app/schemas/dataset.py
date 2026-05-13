from dataclasses import dataclass
from datetime import datetime


@dataclass
class SuperstoreRecord:
    """Typed domain model for a Superstore row."""

    row_id: int

    order_id: str

    order_date: datetime
    ship_date: datetime

    ship_mode: str

    customer_id: str
    customer_name: str
    segment: str

    country: str
    city: str
    state: str
    postal_code: str
    region: str

    product_id: str

    category: str
    sub_category: str
    product_name: str

    sales: float
    quantity: int
    discount: float
    profit: float