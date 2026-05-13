from datetime import date

from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient

from app.api.query_params import DateFilters, get_date_filters


app = FastAPI()


@app.get("/filters")
def read_filters(
    filters: DateFilters = Depends(
        get_date_filters
    ),
):
    return {
        "target_date": filters.target_date,
        "start_date": filters.start_date,
        "end_date": filters.end_date,
    }


def test_date_filters_parse_date_alias_and_range():
    client = TestClient(app)

    response = client.get(
        "/filters",
        params={
            "date": "2024-02-20",
            "start_date": "2024-01-01",
            "end_date": "2024-12-31",
        },
    )

    assert response.status_code == 200
    assert response.json() == {
        "target_date": "2024-02-20",
        "start_date": "2024-01-01",
        "end_date": "2024-12-31",
    }


def test_date_filters_reject_invalid_range():
    client = TestClient(app)

    response = client.get(
        "/filters",
        params={
            "start_date": "2024-12-31",
            "end_date": "2024-01-01",
        },
    )

    assert response.status_code == 400
    assert response.json()["detail"] == (
        "start_date must be before "
        "or equal to end_date"
    )


def test_date_filters_can_be_called_directly():
    filters = get_date_filters(
        target_date=date(2024, 2, 20),
        start_date=None,
        end_date=None,
        region=None,
        category=None,
    )

    assert filters.target_date == date(2024, 2, 20)
