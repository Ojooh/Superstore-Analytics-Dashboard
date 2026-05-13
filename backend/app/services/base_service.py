import logging
from abc import ABC
from datetime import date
from typing import Any, Dict, List

from pandas import DataFrame

from app.data.loader import (
    DatasetRepository,
)

from app.schemas.dataset import (
    SuperstoreRecord,
)

from app.schemas.metadata import (
    DatasetMetadata,
)


logger = logging.getLogger(__name__)


class BaseService(ABC):
    """
    Base service class.

    Responsibilities:
    - provide repository access
    - expose typed dataset access
    - expose metadata access
    - provide reusable utility methods
    """

    def __init__(
        self,
        repository: DatasetRepository,
    ) -> None:

        logger.info(
            "Initializing %s",
            self.__class__.__name__,
        )

        self._repository = repository

    @property
    def dataframe(self) -> DataFrame:
        """
        Returns cached dataframe.
        """

        logger.debug(
            "Retrieving dataframe"
        )

        return self._repository.get_dataset()

    @property
    def records(
        self,
    ) -> List[SuperstoreRecord]:
        """
        Returns typed dataset records.
        """

        logger.debug(
            "Retrieving typed records"
        )

        return self._repository.get_records()

    def get_filtered_records(
        self,
        target_date: date = None,
        start_date: date = None,
        end_date: date = None,
        region: str = None,
        category: str = None,
        default_to_latest: bool = True,
    ) -> List[SuperstoreRecord]:
        """
        Returns records filtered by order date.
        """

        records = self.records

        if not records:
            return records

        if target_date is not None:
            records = [
                record
                for record in records
                if record.order_date.date()
                == target_date
            ]
        elif (
            start_date is not None
            or end_date is not None
        ):
            records = [
                record
                for record in records
                if (
                    start_date is None
                    or record.order_date.date()
                    >= start_date
                )
                and (
                    end_date is None
                    or record.order_date.date()
                    <= end_date
                )
            ]
        elif default_to_latest:
            latest_date = max(
                record.order_date.date()
                for record in records
            )

            records = [
                record
                for record in records
                if record.order_date.date()
                == latest_date
            ]

        if region:
            normalized_region = (
                region.strip().lower()
            )

            records = [
                record
                for record in records
                if record.region.lower()
                == normalized_region
            ]

        if category:
            normalized_category = (
                category.strip().lower()
            )

            records = [
                record
                for record in records
                if record.category.lower()
                == normalized_category
            ]

        return records

    @property
    def metadata(
        self,
    ) -> DatasetMetadata:
        """
        Returns dataset metadata.
        """

        logger.debug(
            "Retrieving dataset metadata"
        )

        return self._repository.get_metadata()

    def refresh_cache(self) -> None:
        """
        Clears repository cache.
        """

        logger.info(
            "Refreshing dataset cache"
        )

        self._repository.clear_cache()

    def dataset_exists(self) -> bool:
        """
        Checks whether dataset is loaded.
        """

        exists = (
            self._repository._cache
            is not None
        )

        logger.debug(
            "Dataset exists: %s",
            exists,
        )

        return exists

    def get_total_rows(self) -> int:
        """
        Returns total dataset rows.
        """

        rows = len(self.dataframe)

        logger.debug(
            "Total rows: %s",
            rows,
        )

        return rows

    def get_total_columns(self) -> int:
        """
        Returns total dataset columns.
        """

        columns = len(
            self.dataframe.columns
        )

        logger.debug(
            "Total columns: %s",
            columns,
        )

        return columns

    def get_column_names(
        self,
    ) -> List[str]:
        """
        Returns dataset column names.
        """

        columns = list(
            self.dataframe.columns
        )

        logger.debug(
            "Retrieved column names"
        )

        return columns

    def get_dataframe_copy(
        self,
    ) -> DataFrame:
        """
        Returns safe dataframe copy.
        """

        logger.debug(
            "Creating dataframe copy"
        )

        return self.dataframe.copy()

    def get_filter_options(
        self,
    ) -> Dict[str, Any]:
        """
        Returns global filter bounds and options.
        """

        records = self.records

        if not records:
            return {
                "min_date": None,
                "max_date": None,
                "regions": [],
                "categories": [],
            }

        order_dates = [
            record.order_date.date()
            for record in records
        ]

        return {
            "min_date": min(
                order_dates
            ).isoformat(),
            "max_date": max(
                order_dates
            ).isoformat(),
            "regions": sorted(
                {
                    record.region
                    for record in records
                }
            ),
            "categories": sorted(
                {
                    record.category
                    for record in records
                }
            ),
        }

    def health_check(
        self,
    ) -> Dict[str, Any]:
        """
        Service health check.
        """

        logger.info(
            "Running service health check"
        )

        return {
            "service": (
                self.__class__.__name__
            ),
            "dataset_loaded": (
                self.dataset_exists()
            ),
            "rows": (
                self.get_total_rows()
                if self.dataset_exists()
                else 0
            ),
        }
