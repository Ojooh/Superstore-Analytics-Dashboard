import logging
from fastapi import APIRouter, Depends

from app.api.dependencies import (
    product_service,
)
from app.api.query_params import (
    DateFilters,
    get_date_filters,
)


router = APIRouter()

logger = logging.getLogger(__name__)


@router.get("/top")
def get_top_products(
    filters: DateFilters = Depends(
        get_date_filters
    ),
):

    logger.info("GET /products/top")

    return product_service.get_top_products(
        target_date=filters.target_date,
        start_date=filters.start_date,
        end_date=filters.end_date,
        region=filters.region,
        category=filters.category,
    )


@router.get("/categories")
def get_sales_by_category(
    filters: DateFilters = Depends(
        get_date_filters
    ),
):

    logger.info("GET /products/categories")

    return product_service.get_sales_by_category(
        target_date=filters.target_date,
        start_date=filters.start_date,
        end_date=filters.end_date,
        region=filters.region,
        category=filters.category,
    )
