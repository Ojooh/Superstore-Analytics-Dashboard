import logging
from datetime import date
from typing import Any, Dict

from app.services.customer_service import (
    CustomerService,
)

from app.services.product_service import (
    ProductService,
)

from app.services.regional_service import (
    RegionalService,
)

from app.services.sales_service import (
    SalesService,
)


logger = logging.getLogger(__name__)


class DashboardService:
    """
    Aggregates all dashboard services.
    """

    def __init__(
        self,
        sales_service: SalesService,
        product_service: ProductService,
        customer_service: CustomerService,
        regional_service: RegionalService,
    ) -> None:

        self.sales_service = (
            sales_service
        )

        self.product_service = (
            product_service
        )

        self.customer_service = (
            customer_service
        )

        self.regional_service = (
            regional_service
        )

    def get_dashboard_data(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> Dict[str, Any]:

        logger.info(
            "Building dashboard data"
        )

        return {
            "kpis": (
                self.sales_service
                .get_kpis(
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "monthly_sales_trend": (
                self.sales_service
                .get_monthly_sales_trend(
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "top_products": (
                self.product_service
                .get_top_products(
                    5,
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "sales_by_category": (
                self.product_service
                .get_sales_by_category(
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "top_customers": (
                self.customer_service
                .get_top_customers(
                    5,
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "sales_by_region": (
                self.regional_service
                .get_sales_by_region(
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
        }
