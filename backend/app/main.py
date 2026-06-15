from contextlib import asynccontextmanager
import logging

from fastapi import FastAPI
from sqlalchemy.exc import SQLAlchemyError

from app.api.router import api_router
from app.api.routes.matching import router as matching_router
from app.api.routes.resumes import router as resumes_router
from app.core.config import get_settings
from app.core.database import Base, engine
from app.models import (  # noqa: F401
    Application,
    ApplicationStatusHistory,
    AuditLog,
    Candidate,
    CandidateSkill,
    Interview,
    Job,
    JobSkill,
    Resume,
    Skill,
    User,
)

settings = get_settings()
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_: FastAPI):
    # For local development we create tables on startup.
    # Replace this with Alembic migrations in non-trivial environments.
    try:
        Base.metadata.create_all(bind=engine)
    except SQLAlchemyError as exc:
        logger.warning("Database initialization skipped: %s", exc)
    yield


app = FastAPI(
    title=settings.app_name,
    debug=settings.debug,
    version="0.1.0",
    lifespan=lifespan,
)

app.include_router(api_router, prefix=settings.api_v1_prefix)
app.include_router(matching_router, prefix="/api", tags=["matching"])
app.include_router(resumes_router, prefix="/api", tags=["resumes"])


@app.get("/", summary="API root")
def root() -> dict[str, str]:
    return {
        "message": f"{settings.app_name} API is running",
        "docs": "/docs",
    }
