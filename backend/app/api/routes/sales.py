import logging
from fastapi import APIRouter, Depends

from app.api.dependencies import (
    sales_service,
)
from app.api.query_params import (
    DateFilters,
    get_date_filters,
)


router = APIRouter()

logger = logging.getLogger(__name__)


@router.get("/kpis")
def get_sales_kpis(
    filters: DateFilters = Depends(
        get_date_filters
    ),
):

    logger.info("GET /sales/kpis")

    return sales_service.get_kpis(
        target_date=filters.target_date,
        start_date=filters.start_date,
        end_date=filters.end_date,
        region=filters.region,
        category=filters.category,
    )


@router.get("/trends/monthly")
def get_monthly_sales(
    filters: DateFilters = Depends(
        get_date_filters
    ),
):

    logger.info("GET /sales/trends/monthly")

    return sales_service.get_monthly_sales_trend(
        target_date=filters.target_date,
        start_date=filters.start_date,
        end_date=filters.end_date,
        region=filters.region,
        category=filters.category,
    )


@router.get("/discount-profit")
def get_discount_profit(
    filters: DateFilters = Depends(
        get_date_filters
    ),
):

    logger.info("GET /sales/discount-profit")

    return sales_service.get_discount_profit_points(
        target_date=filters.target_date,
        start_date=filters.start_date,
        end_date=filters.end_date,
        region=filters.region,
        category=filters.category,
    )
