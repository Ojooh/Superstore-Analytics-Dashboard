from dataclasses import dataclass
from typing import Dict, List


@dataclass
class DatasetMetadata:
    """Typed dataset metadata."""

    loaded_at: str

    rows: int

    columns: int

    column_names: List[str]

    memory_usage_mb: float

    dtypes: Dict[str, str]