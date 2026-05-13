import logging
from collections import defaultdict
from datetime import date
from typing import Any, Dict, List

from app.services.base_service import (
    BaseService,
)


logger = logging.getLogger(__name__)


class CustomerService(BaseService):

    def get_top_customers(
        self,
        limit: int = 10,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:

        logger.info(
            "Calculating top customers"
        )

        customer_data = defaultdict(
            lambda: {
                "name": "",
                "sales": 0.0,
                "profit": 0.0,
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

            customer_id = (
                record.customer_id
            )

            customer_data[customer_id][
                "name"
            ] = (
                record.customer_name
            )

            customer_data[customer_id][
                "sales"
            ] += record.sales

            customer_data[customer_id][
                "profit"
            ] += record.profit

            customer_data[customer_id][
                "orders"
            ].add(record.order_id)

        results = []

        for (
            customer_id,
            values,
        ) in customer_data.items():

            results.append(
                {
                    "customer_id": (
                        customer_id
                    ),
                    "customer_name": (
                        values["name"]
                    ),
                    "sales": round(
                        values["sales"],
                        2,
                    ),
                    "profit": round(
                        values["profit"],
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
