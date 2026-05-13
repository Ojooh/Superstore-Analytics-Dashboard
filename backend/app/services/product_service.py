import logging
from collections import defaultdict
from datetime import date
from typing import Any, Dict, List

from app.services.base_service import (
    BaseService,
)


logger = logging.getLogger(__name__)


class ProductService(BaseService):

    def get_top_products(
        self,
        limit: int = 10,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:

        logger.info(
            "Calculating top products"
        )

        product_data = defaultdict(
            lambda: {
                "sales": 0.0,
                "profit": 0.0,
                "quantity": 0,
                "orders": set(),
            }
        )

        for record in self.get_filtered_records(
            target_date=target_date,
            start_date=start_date,
            end_date=end_date,
            region=region,
            category=category,
        ):

            product = (
                record.product_name
            )

            product_data[product][
                "sales"
            ] += record.sales

            product_data[product][
                "profit"
            ] += record.profit

            product_data[product][
                "quantity"
            ] += record.quantity

            product_data[product][
                "orders"
            ].add(record.order_id)

        results = []

        for (
            product,
            values,
        ) in product_data.items():

            results.append(
                {
                    "product": product,
                    "sales": round(
                        values["sales"],
                        2,
                    ),
                    "profit": round(
                        values["profit"],
                        2,
                    ),
                    "quantity": (
                        values["quantity"]
                    ),
                    "unit_price": round(
                        (
                            values["sales"]
                            / values["quantity"]
                        )
                        if values["quantity"] > 0
                        else 0,
                        2,
                    ),
                    "orders": len(
                        values["orders"]
                    ),
                }
            )

        return sorted(
            results,
            key=lambda item: item[
                "sales"
            ],
            reverse=True,
        )[:limit]

    def get_sales_by_category(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:

        logger.info(
            "Calculating sales by category"
        )

        category_data = defaultdict(
            lambda: {
                "sales": 0.0,
                "profit": 0.0,
            }
        )

        for record in self.get_filtered_records(
            target_date=target_date,
            start_date=start_date,
            end_date=end_date,
            region=region,
            category=category,
        ):

            category = (
                record.category
            )

            category_data[category][
                "sales"
            ] += record.sales

            category_data[category][
                "profit"
            ] += record.profit

        return sorted(
            [
                {
                    "category": category,
                    "sales": round(
                        values["sales"],
                        2,
                    ),
                    "profit": round(
                        values["profit"],
                        2,
                    ),
                }
                for (
                    category,
                    values,
                ) in category_data.items()
            ],
            key=lambda item: item[
                "sales"
            ],
            reverse=True,
        )
