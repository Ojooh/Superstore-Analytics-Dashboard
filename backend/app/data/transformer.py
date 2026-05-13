import logging

import pandas as pd


logger = logging.getLogger(__name__)


class DataTransformer:
    """Handles dataframe transformations."""

    DATE_COLUMNS = [
        "Order Date",
        "Ship Date",
    ]

    NUMERIC_COLUMNS = {
        "Sales": float,
        "Profit": float,
        "Discount": float,
        "Quantity": int,
    }

    def transform(
        self,
        df: pd.DataFrame,
    ) -> pd.DataFrame:

        logger.info(
            "Starting dataframe transformations"
        )

        self._transform_dates(df)

        self._transform_numeric_columns(df)

        logger.info(
            "Dataframe transformations completed"
        )

        return df

    def _transform_dates(
        self,
        df: pd.DataFrame,
    ) -> None:

        for column in self.DATE_COLUMNS:

            logger.info(
                "Converting '%s' to datetime",
                column,
            )

            df[column] = pd.to_datetime(
                df[column]
            )

    def _transform_numeric_columns(
        self,
        df: pd.DataFrame,
    ) -> None:

        for column, dtype in (
            self.NUMERIC_COLUMNS.items()
        ):

            logger.info(
                "Converting '%s' to %s",
                column,
                dtype.__name__,
            )

            df[column] = df[column].astype(
                dtype
            )