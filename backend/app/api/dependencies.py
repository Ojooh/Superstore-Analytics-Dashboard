import logging
from pathlib import Path

from app.core.config import settings

from app.data.loader import (
    ParquetDataSource,
    DatasetRepository,
)

from app.data.transformer import (
    DataTransformer,
)

from app.data.validator import (
    DatasetValidator,
    RequiredColumnsValidator,
    NullValuesValidator,
    NumericValuesValidator,
)

from app.services.sales_service import (
    SalesService,
)

from app.services.product_service import (
    ProductService,
)

from app.services.customer_service import (
    CustomerService,
)

from app.services.regional_service import (
    RegionalService,
)


logger = logging.getLogger(__name__)


# ----------------------------
# Validators
# ----------------------------
validators = [
    RequiredColumnsValidator(),
    NullValuesValidator(),
    NumericValuesValidator(),
]

dataset_validator = DatasetValidator(validators)


# ----------------------------
# Data Layer
# ----------------------------
data_source = ParquetDataSource(
    settings.PARQUET_DATA_PATH
)

transformer = DataTransformer()

repository = DatasetRepository(
    data_source=data_source,
    validator=dataset_validator,
    transformer=transformer,
)


# ----------------------------
# Services (singletons)
# ----------------------------
sales_service = SalesService(repository)

product_service = ProductService(repository)

customer_service = CustomerService(repository)

regional_service = RegionalService(repository)