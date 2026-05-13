import logging
from fastapi import APIRouter, Depends

from app.api.dependencies import (
    regional_service,
)
from app.api.query_params import (
    DateFilters,
    get_date_filters,
)


router = APIRouter()

logger = logging.getLogger(__name__)


@router.get("/sales")
def get_sales_by_region(
    filters: DateFilters = Depends(
        get_date_filters
    ),
):

    logger.info("GET /regions/sales")

    return regional_service.get_sales_by_region(
        target_date=filters.target_date,
        start_date=filters.start_date,
        end_date=filters.end_date,
        region=filters.region,
        category=filters.category,
    )
