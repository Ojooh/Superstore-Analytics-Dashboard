import logging
from fastapi import APIRouter, Depends

from app.api.dependencies import (
    customer_service,
)
from app.api.query_params import (
    DateFilters,
    get_date_filters,
)


router = APIRouter()

logger = logging.getLogger(__name__)


@router.get("/top")
def get_top_customers(
    filters: DateFilters = Depends(
        get_date_filters
    ),
):

    logger.info("GET /customers/top")

    return customer_service.get_top_customers(
        target_date=filters.target_date,
        start_date=filters.start_date,
        end_date=filters.end_date,
        region=filters.region,
        category=filters.category,
    )
