from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from app.core.enums import ApplicationStatus


class ApplicationBase(BaseModel):
    candidate_id: UUID
    job_id: UUID
    status: ApplicationStatus = ApplicationStatus.APPLIED
    source: str | None = None
    match_score: float | None = None
    ranking_explanation: dict = Field(default_factory=dict)
    notes: str | None = None


class ApplicationCreate(ApplicationBase):
    pass


class ApplicationUpdate(BaseModel):
    status: ApplicationStatus | None = None
    source: str | None = None
    match_score: float | None = None
    ranking_explanation: dict | None = None
    notes: str | None = None


class ApplicationRead(ApplicationBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    applied_at: datetime
    updated_at: datetime | None = None


class ApplicationStatusHistoryRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    application_id: UUID
    from_status: ApplicationStatus | None = None
    to_status: ApplicationStatus
    changed_by: UUID | None = None
    reason: str | None = None
    changed_at: datetime
