import logging
from abc import ABC, abstractmethod
from dataclasses import asdict
from datetime import datetime
from typing import List, Optional

import pandas as pd

from app.data.transformer import (
    DataTransformer,
)

from app.data.validator import (
    DatasetValidator,
)

from app.schemas.dataset import (
    SuperstoreRecord,
)

from app.schemas.metadata import (
    DatasetMetadata,
)


logger = logging.getLogger(__name__)


class DatasetLoadError(Exception):
    """Raised when dataset loading fails."""
    pass


class DataSource(ABC):
    """Abstract data source."""

    @abstractmethod
    def load(self) -> pd.DataFrame:
        pass


class ParquetDataSource(DataSource):
    """Loads dataset from parquet file."""

    def __init__(
        self,
        file_path,
    ) -> None:

        self.file_path = file_path

    def load(self) -> pd.DataFrame:

        logger.info(
            "Loading parquet dataset from %s",
            self.file_path,
        )

        if not self.file_path.exists():

            logger.error(
                "Dataset file not found"
            )

            raise FileNotFoundError(
                f"Dataset not found at "
                f"{self.file_path}"
            )

        df = pd.read_parquet(
            self.file_path
        )

        logger.info(
            "Dataset loaded successfully"
        )

        return df


class DatasetRepository:
    """
    Repository responsible for:
    - loading data
    - transforming data
    - validating data
    - caching data
    - metadata management
    """

    def __init__(
        self,
        data_source: DataSource,
        validator: DatasetValidator,
        transformer: DataTransformer,
    ) -> None:

        self.data_source = data_source

        self.validator = validator

        self.transformer = transformer

        self._cache: Optional[
            pd.DataFrame
        ] = None

        self._metadata: Optional[
            DatasetMetadata
        ] = None

        self._records: Optional[
            List[SuperstoreRecord]
        ] = None

    def get_dataset(self) -> pd.DataFrame:

        if self._cache is not None:

            logger.info(
                "Returning cached dataset"
            )

            return self._cache

        try:

            logger.info(
                "Starting dataset pipeline"
            )

            df = self.data_source.load()

            df = self.transformer.transform(
                df
            )

            self.validator.validate(df)

            self._cache = df

            self._metadata = (
                self._build_metadata(df)
            )

            logger.info(
                "Dataset pipeline completed"
            )

            return df

        except Exception as error:

            logger.exception(
                "Dataset pipeline failed"
            )

            raise DatasetLoadError(
                f"Failed to load dataset: "
                f"{error}"
            ) from error

    def get_records(
        self,
    ) -> List[SuperstoreRecord]:

        if self._records is not None:

            logger.info(
                "Returning cached typed records"
            )

            return self._records

        logger.info(
            "Converting dataframe to typed records"
        )

        df = self.get_dataset()

        self._records = [
            SuperstoreRecord(
                row_id=row["Row ID"],
                order_id=row["Order ID"],
                order_date=row["Order Date"],
                ship_date=row["Ship Date"],
                ship_mode=row["Ship Mode"],
                customer_id=row["Customer ID"],
                customer_name=row[
                    "Customer Name"
                ],
                segment=row["Segment"],
                country=row["Country"],
                city=row["City"],
                state=row["State"],
                postal_code=str(
                    row["Postal Code"]
                ),
                region=row["Region"],
                product_id=row["Product ID"],
                category=row["Category"],
                sub_category=row[
                    "Sub-Category"
                ],
                product_name=row[
                    "Product Name"
                ],
                sales=row["Sales"],
                quantity=row["Quantity"],
                discount=row["Discount"],
                profit=row["Profit"],
            )
            for _, row in df.iterrows()
        ]

        return self._records

    def get_metadata(
        self,
    ) -> DatasetMetadata:

        if self._metadata is None:

            logger.info(
                "Metadata missing. "
                "Loading dataset first."
            )

            self.get_dataset()

        return self._metadata

    def clear_cache(self) -> None:

        logger.info(
            "Clearing dataset cache"
        )

        self._cache = None

        self._metadata = None

        self._records = None

    def _build_metadata(
        self,
        df: pd.DataFrame,
    ) -> DatasetMetadata:

        logger.info(
            "Building dataset metadata"
        )

        return DatasetMetadata(
            loaded_at=(
                datetime.utcnow()
                .isoformat()
            ),
            rows=len(df),
            columns=len(df.columns),
            column_names=list(df.columns),
            memory_usage_mb=round(
                df.memory_usage(
                    deep=True
                ).sum()
                / 1024
                / 1024,
                2,
            ),
            dtypes={
                column: str(dtype)
                for column, dtype
                in df.dtypes.items()
            },
        )

    def get_metadata_dict(
        self,
    ) -> dict:

        metadata = self.get_metadata()

        return asdict(metadata)

    def get_filter_options(
        self,
    ) -> dict:

        records = self.get_records()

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
