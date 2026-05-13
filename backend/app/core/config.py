import logging
from pathlib import Path


logger = logging.getLogger(__name__)


class Settings:
    """Application configuration."""

    BASE_DIR = Path(__file__).resolve().parents[3]

    DATABASE_DIR = BASE_DIR / "database"

    CSV_DATA_PATH = DATABASE_DIR / "superstore.csv"

    ARROW_DATA_PATH = DATABASE_DIR / "superstore.arrow"

    PARQUET_DATA_PATH = DATABASE_DIR / "superstore.parquet"

    RAW_DATA_DIR = DATABASE_DIR / "raw"

    STATIC_DIR = BASE_DIR / "backend" / "app" / "static"

    API_TITLE = "Superstore Analytics API"

    API_VERSION = "1.0.0"

    LOG_LEVEL = logging.INFO

    SOURCE_URL = None
    # SOURCE_URL = (
    #     "https://community.tableau.com/"
    #     "servlet/JiveServlet/downloadBody/"
    #     "1236-102-2-15278/"
    #     "Sample%20-%20Superstore.xls"
    # )


settings = Settings()


# ensure directories exist
settings.DATABASE_DIR.mkdir(
    parents=True,
    exist_ok=True,
)

settings.RAW_DATA_DIR.mkdir(
    parents=True,
    exist_ok=True,
)
