import logging
from collections import defaultdict
from datetime import date
from typing import Any, Dict, List

from app.services.base_service import (
    BaseService,
)


logger = logging.getLogger(__name__)


class SalesService(BaseService):

    def get_kpis(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> Dict[str, Any]:

        logger.info(
            "Calculating sales KPIs"
        )

        records = self.get_filtered_records(
            target_date=target_date,
            start_date=start_date,
            end_date=end_date,
            region=region,
            category=category,
        )

        total_sales = sum(
            record.sales
            for record in records
        )

        total_profit = sum(
            record.profit
            for record in records
        )

        total_orders = len(
            {
                record.order_id
                for record in records
            }
        )

        average_order_value = (
            total_sales / total_orders
            if total_orders > 0
            else 0
        )

        profit_margin = (
            (
                total_profit
                / total_sales
            )
            * 100
            if total_sales > 0
            else 0
        )

        return {
            "total_sales": round(
                total_sales,
                2,
            ),
            "total_profit": round(
                total_profit,
                2,
            ),
            "total_orders": total_orders,
            "average_order_value": round(
                average_order_value,
                2,
            ),
            "profit_margin": round(
                profit_margin,
                2,
            ),
        }

    def get_monthly_sales_trend(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:

        logger.info(
            "Calculating monthly sales trend"
        )

        records = self.get_filtered_records(
            target_date=target_date,
            start_date=start_date,
            end_date=end_date,
            region=region,
            category=category,
        )

        monthly_sales = defaultdict(
            float
        )

        for record in records:

            month = (
                record.order_date.strftime(
                    "%Y-%m"
                )
            )

            monthly_sales[
                month
            ] += record.sales

        return sorted(
            [
                {
                    "month": month,
                    "sales": round(
                        sales,
                        2,
                    ),
                }
                for month, sales in (
                    monthly_sales.items()
                )
            ],
            key=lambda item: item[
                "month"
            ],
        )

    def get_discount_profit_points(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:

        logger.info(
            "Calculating discount profit points"
        )

        return [
            {
                "discount": round(
                    record.discount,
                    2,
                ),
                "profit": round(
                    record.profit,
                    2,
                ),
                "sales": round(
                    record.sales,
                    2,
                ),
                "quantity": record.quantity,
                "product": (
                    record.product_name
                ),
                "category": (
                    record.category
                ),
                "region": record.region,
            }
            for record in self.get_filtered_records(
                target_date=target_date,
                start_date=start_date,
                end_date=end_date,
                region=region,
                category=category,
            )
        ]
