from dataclasses import dataclass
from datetime import date

from fastapi import HTTPException, Query


@dataclass(frozen=True)
class DateFilters:
    target_date: date = None
    start_date: date = None
    end_date: date = None
    region: str = None
    category: str = None


def get_date_filters(
    target_date: date = Query(
        default=None,
        alias="date",
    ),
    start_date: date = Query(
        default=None,
    ),
    end_date: date = Query(
        default=None,
    ),
    region: str = Query(
        default=None,
    ),
    category: str = Query(
        default=None,
    ),
) -> DateFilters:
    if (
        start_date is not None
        and end_date is not None
        and start_date > end_date
    ):
        raise HTTPException(
            status_code=400,
            detail=(
                "start_date must be before "
                "or equal to end_date"
            ),
        )

    return DateFilters(
        target_date=target_date,
        start_date=start_date,
        end_date=end_date,
        region=region,
        category=category,
    )
