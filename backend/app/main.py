import logging

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

from app.api.routes import (
    sales,
    products,
    regions,
    customers,
)

from app.api.dependencies import (
    repository,
)


logging.basicConfig(
    level=settings.LOG_LEVEL,
    format=(
        "%(asctime)s - %(name)s - "
        "%(levelname)s - %(message)s"
    ),
)

logger = logging.getLogger(__name__)


class AppFactory:
    """
    Application factory responsible for:
    - FastAPI app creation
    - router registration
    - dependency initialization (via dependency module)
    """

    def __init__(self) -> None:

        logger.info(
            "Initializing FastAPI application"
        )

        self.app = FastAPI(
            title=settings.API_TITLE,
            version=settings.API_VERSION,
        )

        self._register_middleware()

        self._register_routes()

        self._register_core_routes()

        self._register_frontend_routes()

    def _register_middleware(self) -> None:

        self.app.add_middleware(
            CORSMiddleware,
            allow_origins=[
                "http://localhost:5173",
                "http://127.0.0.1:5173",
            ],
            allow_credentials=True,
            allow_methods=["*"],
            allow_headers=["*"],
        )

    def _register_routes(self) -> None:

        logger.info(
            "Registering API routers"
        )

        self.app.include_router(
            sales.router,
            prefix="/sales",
            tags=["Sales"],
        )

        self.app.include_router(
            products.router,
            prefix="/products",
            tags=["Products"],
        )

        self.app.include_router(
            regions.router,
            prefix="/regions",
            tags=["Regions"],
        )

        self.app.include_router(
            customers.router,
            prefix="/customers",
            tags=["Customers"],
        )

    def _register_core_routes(self) -> None:

        @self.app.get("/")
        def root():

            logger.info(
                "Root endpoint called"
            )

            index_path = (
                settings.STATIC_DIR
                / "index.html"
            )

            if index_path.exists():
                return FileResponse(
                    index_path
                )

            return {
                "message": (
                    "Superstore Analytics API"
                )
            }

        @self.app.get("/health")
        def health_check() -> dict:

            logger.info(
                "Health check endpoint called"
            )

            return {"status": "ok"}

        @self.app.get("/dataset/info")
        def dataset_info() -> dict:

            logger.info(
                "Dataset info endpoint called"
            )

            metadata = (
                repository
                .get_metadata()
            )

            return {
                "rows": metadata.rows,
                "columns": metadata.columns,
                "memory_usage_mb": metadata.memory_usage_mb,
                "loaded_at": metadata.loaded_at,
            }

        @self.app.get("/dataset/filters")
        def dataset_filters() -> dict:

            logger.info(
                "Dataset filters endpoint called"
            )

            return repository.get_filter_options()

    def _register_frontend_routes(self) -> None:

        static_dir = settings.STATIC_DIR

        if not static_dir.exists():
            logger.info(
                "Frontend static directory not found"
            )
            return

        assets_dir = static_dir / "assets"

        if assets_dir.exists():
            self.app.mount(
                "/assets",
                StaticFiles(directory=assets_dir),
                name="assets",
            )

        @self.app.get("/{path:path}")
        def serve_frontend(path: str):

            requested_path = (
                static_dir / path
            )

            if (
                requested_path.exists()
                and requested_path.is_file()
            ):
                return FileResponse(
                    requested_path
                )

            index_path = (
                static_dir / "index.html"
            )

            if index_path.exists():
                return FileResponse(
                    index_path
                )

            raise HTTPException(
                status_code=404,
                detail="Frontend build not found",
            )


# ----------------------------
# App instance
# ----------------------------
factory = AppFactory()

app = factory.app
