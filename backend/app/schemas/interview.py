from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, model_validator

from app.core.enums import InterviewStatus, InterviewType


class InterviewBase(BaseModel):
    application_id: UUID
    interviewer_name: str
    interviewer_email: str | None = None
    interview_type: InterviewType
    scheduled_start: datetime
    scheduled_end: datetime
    timezone: str | None = None
    location_or_link: str | None = None
    status: InterviewStatus = InterviewStatus.SCHEDULED
    notes: str | None = None

    @model_validator(mode="after")
    def validate_schedule(self) -> "InterviewBase":
        if self.scheduled_end <= self.scheduled_start:
            raise ValueError("scheduled_end must be after scheduled_start")
        return self


class InterviewCreate(InterviewBase):
    pass


class InterviewUpdate(BaseModel):
    interviewer_name: str | None = None
    interviewer_email: str | None = None
    interview_type: InterviewType | None = None
    scheduled_start: datetime | None = None
    scheduled_end: datetime | None = None
    timezone: str | None = None
    location_or_link: str | None = None
    status: InterviewStatus | None = None
    notes: str | None = None


class InterviewRead(InterviewBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_at: datetime
    updated_at: datetime | None = None
