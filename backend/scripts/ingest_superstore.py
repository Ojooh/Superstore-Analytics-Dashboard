import logging
from pathlib import Path
from typing import Optional

import pandas as pd
import requests
import duckdb

from app.core.config import settings


logger = logging.getLogger(__name__)


class SuperstorePipeline:
    """
    ETL Pipeline:
    1. Acquire dataset (download OR local fallback)
    2. Load into DataFrame
    3. Export Arrow + Parquet
    """

    def __init__(self) -> None:

        self.raw_dir = settings.RAW_DATA_DIR

        self.raw_xls = self.raw_dir / "superstore.xls"
        self.raw_csv = self.raw_dir / "superstore.csv"
        self.raw_xlsx = self.raw_dir / "superstore.xlsx"

        self.arrow_path = settings.ARROW_DATA_PATH
        self.parquet_path = settings.PARQUET_DATA_PATH

    # ----------------------------
    # STEP 1: ACQUIRE DATA
    # ----------------------------
    def acquire(self) -> Path:

        logger.info("Acquiring dataset")

        # ----------------------------
        # CASE 1: SOURCE URL EXISTS
        # ----------------------------
        if getattr(settings, "SOURCE_URL", None):

            logger.info(
                "SOURCE_URL found → downloading dataset"
            )

            self.raw_dir.mkdir(
                parents=True,
                exist_ok=True,
            )

            response = requests.get(
                settings.SOURCE_URL
            )

            response.raise_for_status()

            self.raw_xls.write_bytes(
                response.content
            )

            return self.raw_xls

        # ----------------------------
        # CASE 2: CHECK LOCAL FILES
        # ----------------------------
        logger.info(
            "No SOURCE_URL → checking local files"
        )

        candidates = [
            self.raw_csv,
            self.raw_xlsx,
            self.raw_xls,
        ]

        for file in candidates:

            if file.exists():

                logger.info(
                    "Found local dataset: %s",
                    file,
                )

                return file

        # ----------------------------
        # CASE 3: NOTHING FOUND
        # ----------------------------
        raise FileNotFoundError(
            "No dataset found in SOURCE_URL "
            "or database/raw folder"
        )

    # ----------------------------
    # STEP 2: LOAD DATAFRAME
    # ----------------------------
    def load(self, file_path: Path) -> pd.DataFrame:

        logger.info(
            "Loading dataset: %s",
            file_path,
        )

        suffix = file_path.suffix.lower()

        if suffix == ".csv":
            return pd.read_csv(file_path)

        if suffix in [".xlsx", ".xls"]:

            xls = pd.ExcelFile(
                file_path,
                engine="xlrd",
            )

            if "Orders" in xls.sheet_names:

                return pd.read_excel(
                    xls,
                    sheet_name="Orders",
                )

            return pd.read_excel(xls)

        raise ValueError(
            f"Unsupported format: {suffix}"
        )

    # ----------------------------
    # STEP 3: EXPORT ARROW
    # ----------------------------
    def export_arrow(
        self,
        df: pd.DataFrame,
    ) -> Path:

        logger.info("Exporting Arrow")

        df.to_feather(
            self.arrow_path
        )

        return self.arrow_path

    # ----------------------------
    # STEP 4: EXPORT PARQUET (DUCKDB)
    # ----------------------------
    def export_parquet(
        self,
        df: pd.DataFrame,
    ) -> Path:

        logger.info("Exporting Parquet")

        temp_csv = self.raw_dir / "_temp.csv"

        df.to_csv(temp_csv, index=False)

        conn = duckdb.connect(":memory:")

        conn.execute(
            f"""
            COPY (
                SELECT * FROM read_csv_auto('{temp_csv}')
            )
            TO '{self.parquet_path}'
            (FORMAT PARQUET, COMPRESSION ZSTD)
            """
        )

        temp_csv.unlink(missing_ok=True)

        return self.parquet_path

    # ----------------------------
    # RUN PIPELINE
    # ----------------------------
    def run(self) -> Path:

        file_path = self.acquire()

        df = self.load(file_path)

        self.export_arrow(df)

        parquet = self.export_parquet(df)

        logger.info(
            "Pipeline completed → %s",
            parquet,
        )

        return parquet


# ----------------------------
# CLI
# ----------------------------
if __name__ == "__main__":

    logging.basicConfig(level=logging.INFO)

    pipeline = SuperstorePipeline()

    pipeline.run()