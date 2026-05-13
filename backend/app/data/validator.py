import logging
from abc import ABC, abstractmethod
from typing import List, Final

import pandas as pd


logger = logging.getLogger(__name__)


class DataValidationError(Exception):
    """Custom exception for dataset validation errors."""
    pass


class Validator(ABC):
    """Abstract base validator."""

    @abstractmethod
    def validate(self, df: pd.DataFrame) -> None:
        pass


class RequiredColumnsValidator(Validator):
    """Validates required columns exist in dataframe."""

    REQUIRED_COLUMNS: Final[list[str]] = [
        "Row ID",
        "Order ID",
        "Order Date",
        "Ship Date",
        "Ship Mode",
        "Customer ID",
        "Customer Name",
        "Segment",
        "Country",
        "City",
        "State",
        "Postal Code",
        "Region",
        "Product ID",
        "Category",
        "Sub-Category",
        "Product Name",
        "Sales",
        "Quantity",
        "Discount",
        "Profit",
    ]

    def validate(self, df: pd.DataFrame) -> None:

        logger.info(
            "Validating required columns"
        )

        missing_columns = [
            column
            for column in self.REQUIRED_COLUMNS
            if column not in df.columns
        ]

        if missing_columns:

            logger.error(
                "Missing columns detected: %s",
                missing_columns,
            )

            raise DataValidationError(
                f"Missing required columns: "
                f"{missing_columns}"
            )

        logger.info(
            "Required columns validation passed"
        )


class NullValuesValidator(Validator):
    """Validates critical columns do not contain null values."""

    CRITICAL_COLUMNS: List[str] = [
        "Sales",
        "Profit",
        "Order Date",
        "Region",
    ]

    def validate(self, df: pd.DataFrame) -> None:

        logger.info(
            "Validating null values"
        )

        null_counts = (
            df[self.CRITICAL_COLUMNS]
            .isnull()
            .sum()
        )

        invalid_columns = {
            col: int(count)
            for col, count in null_counts.items()
            if count > 0
        }

        if invalid_columns:

            logger.error(
                "Null values found: %s",
                invalid_columns,
            )

            raise DataValidationError(
                f"Null values found: "
                f"{invalid_columns}"
            )

        logger.info(
            "Null values validation passed"
        )


class NumericValuesValidator(Validator):
    """Validates numeric fields contain valid values."""

    def validate(self, df: pd.DataFrame) -> None:

        logger.info(
            "Validating numeric values"
        )

        if (df["Quantity"] < 0).any():

            logger.error(
                "Negative quantity values found"
            )

            raise DataValidationError(
                "Negative quantity values found"
            )

        if (df["Sales"] < 0).any():

            logger.error(
                "Negative sales values found"
            )

            raise DataValidationError(
                "Negative sales values found"
            )

        logger.info(
            "Numeric values validation passed"
        )


class DatasetValidator:
    """Runs all dataframe validators."""

    def __init__(
        self,
        validators: List[Validator],
    ) -> None:
        self.validators = validators

    def validate(
        self,
        df: pd.DataFrame,
    ) -> None:

        logger.info(
            "Starting dataset validation"
        )

        for validator in self.validators:

            logger.info(
                "Running validator: %s",
                validator.__class__.__name__,
            )

            validator.validate(df)

        logger.info(
            "Dataset validation completed"
        )