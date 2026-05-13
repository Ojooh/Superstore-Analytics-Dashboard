import logging
from collections import defaultdict
from datetime import date
from typing import Any, Dict, List

from app.schemas.dataset import (
    SuperstoreRecord,
)

from app.services.base_service import (
    BaseService,
)


logger = logging.getLogger(__name__)


class AnalyticsService(BaseService):
    """
    Analytics service using strictly typed records.

    This service intentionally avoids direct
    dataframe usage for stronger typing and
    cleaner domain-driven architecture.
    """

    def get_kpis(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> Dict[str, Any]:
        """
        Returns high-level business KPIs.
        """

        logger.info(
            "Calculating KPIs"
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

        total_customers = len(
            {
                record.customer_id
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
            "total_customers": (
                total_customers
            ),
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
        """
        Returns monthly sales trend.
        """

        logger.info(
            "Calculating monthly sales trend"
        )

        monthly_sales = defaultdict(
            float
        )

        for record in self.get_filtered_records(
            target_date=target_date,
            start_date=start_date,
            end_date=end_date,
            region=region,
            category=category,
        ):

            month_key = (
                record.order_date.strftime(
                    "%Y-%m"
                )
            )

            monthly_sales[
                month_key
            ] += record.sales

        return sorted(
            [
                {
                    "date": month,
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
                "date"
            ],
        )

    def get_sales_by_region(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:
        """
        Returns regional sales summary.
        """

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

    def get_top_products(
        self,
        limit: int = 10,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:
        """
        Returns top-selling products.
        """

        logger.info(
            "Calculating top %s products",
            limit,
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
        """
        Returns sales grouped by category.
        """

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

        results = []

        for (
            category,
            values,
        ) in category_data.items():

            results.append(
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
            )

        return sorted(
            results,
            key=lambda item: item[
                "sales"
            ],
            reverse=True,
        )

    def get_top_customers(
        self,
        limit: int = 10,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> List[Dict[str, Any]]:
        """
        Returns top customers by sales.
        """

        logger.info(
            "Calculating top customers"
        )

        customer_data = defaultdict(
            lambda: {
                "sales": 0.0,
                "profit": 0.0,
                "orders": set(),
                "name": "",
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
                "sales"
            ] += record.sales

            customer_data[customer_id][
                "profit"
            ] += record.profit

            customer_data[customer_id][
                "orders"
            ].add(record.order_id)

            customer_data[customer_id][
                "name"
            ] = (
                record.customer_name
            )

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

    def get_dataset_summary(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
    ) -> Dict[str, Any]:
        """
        Returns complete dataset summary.
        """

        logger.info(
            "Generating dataset summary"
        )

        return {
            "metadata": (
                self.metadata
            ),
            "kpis": self.get_kpis(
                target_date=target_date,
                start_date=start_date,
                end_date=end_date,
                region=region,
                category=category,
            ),
            "sales_by_region": (
                self.get_sales_by_region(
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "sales_by_category": (
                self.get_sales_by_category(
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "top_products": (
                self.get_top_products(
                    5,
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "top_customers": (
                self.get_top_customers(
                    5,
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
            "monthly_sales_trend": (
                self.get_monthly_sales_trend(
                    target_date=target_date,
                    start_date=start_date,
                    end_date=end_date,
                    region=region,
                    category=category,
                )
            ),
        }
