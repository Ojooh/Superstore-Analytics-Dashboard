import logging
from collections import defaultdict
from datetime import date
from typing import Any, Dict, List

from app.services.base_service import (
    BaseService,
)


logger = logging.getLogger(__name__)


class RegionalService(BaseService):

    def get_sales_by_region(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:

        logger.info(
            "Calculating sales by region"
        )

        regional_data = defaultdict(
            lambda: {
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

            region = record.region

            regional_data[region][
                "sales"
            ] += record.sales

            regional_data[region][
                "profit"
            ] += record.profit

            regional_data[region][
                "orders"
            ].add(record.order_id)

        results = []

        for (
            region,
            values,
        ) in regional_data.items():

            results.append(
                {
                    "region": region,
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
        )
    
