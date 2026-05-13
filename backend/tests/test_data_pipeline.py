import pandas as pd
import pytest

from app.data.loader import DataSource, DatasetRepository
from app.data.transformer import DataTransformer
from app.data.validator import (
    DataValidationError,
    DatasetValidator,
    NullValuesValidator,
    NumericValuesValidator,
    RequiredColumnsValidator,
)


class InMemoryDataSource(DataSource):
    def __init__(self, dataframe):
        self.dataframe = dataframe
        self.load_count = 0

    def load(self):
        self.load_count += 1
        return self.dataframe.copy()


def build_validator():
    return DatasetValidator(
        [
            RequiredColumnsValidator(),
            NullValuesValidator(),
            NumericValuesValidator(),
        ]
    )


def test_transformer_converts_dates_and_numeric_columns(sample_dataframe):
    transformed = DataTransformer().transform(sample_dataframe.copy())

    assert pd.api.types.is_datetime64_any_dtype(transformed["Order Date"])
    assert pd.api.types.is_datetime64_any_dtype(transformed["Ship Date"])
    assert pd.api.types.is_float_dtype(transformed["Sales"])
    assert pd.api.types.is_float_dtype(transformed["Profit"])
    assert pd.api.types.is_float_dtype(transformed["Discount"])
    assert pd.api.types.is_integer_dtype(transformed["Quantity"])


def test_required_columns_validator_reports_missing_columns(sample_dataframe):
    df = sample_dataframe.drop(columns=["Sales", "Profit"])

    with pytest.raises(DataValidationError) as error:
        RequiredColumnsValidator().validate(df)

    assert "Sales" in str(error.value)
    assert "Profit" in str(error.value)


def test_null_values_validator_reports_critical_nulls(sample_dataframe):
    df = sample_dataframe.copy()
    df.loc[0, "Region"] = None

    with pytest.raises(DataValidationError) as error:
        NullValuesValidator().validate(df)

    assert "Region" in str(error.value)


def test_numeric_values_validator_rejects_negative_sales(sample_dataframe):
    df = DataTransformer().transform(sample_dataframe.copy())
    df.loc[0, "Sales"] = -1

    with pytest.raises(DataValidationError, match="Negative sales"):
        NumericValuesValidator().validate(df)


def test_numeric_values_validator_rejects_negative_quantity(sample_dataframe):
    df = DataTransformer().transform(sample_dataframe.copy())
    df.loc[0, "Quantity"] = -1

    with pytest.raises(DataValidationError, match="Negative quantity"):
        NumericValuesValidator().validate(df)


def test_dataset_repository_loads_transforms_validates_and_caches(sample_dataframe):
    data_source = InMemoryDataSource(sample_dataframe)
    repository = DatasetRepository(
        data_source=data_source,
        validator=build_validator(),
        transformer=DataTransformer(),
    )

    first = repository.get_dataset()
    second = repository.get_dataset()
    metadata = repository.get_metadata()
    records = repository.get_records()

    assert data_source.load_count == 1
    assert first is second
    assert metadata.rows == 2
    assert metadata.columns == len(sample_dataframe.columns)
    assert records[0].order_id == "O-100"
    assert records[0].postal_code == "10001"
    assert records[0].sales == 100.00
    assert records[0].quantity == 2


def test_dataset_repository_clear_cache_forces_reload(sample_dataframe):
    data_source = InMemoryDataSource(sample_dataframe)
    repository = DatasetRepository(
        data_source=data_source,
        validator=build_validator(),
        transformer=DataTransformer(),
    )

    repository.get_dataset()
    repository.clear_cache()
    repository.get_dataset()

    assert data_source.load_count == 2
