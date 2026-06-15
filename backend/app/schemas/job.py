from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from app.core.enums import EmploymentType, JobStatus


class JobBase(BaseModel):
    title: str
    department: str | None = None
    location: str | None = None
    employment_type: EmploymentType | None = None
    description: str
    required_skills: list[str] = Field(default_factory=list)
    min_experience_years: float | None = None
    status: JobStatus = JobStatus.DRAFT


class JobCreate(JobBase):
    created_by: UUID | None = None


class JobUpdate(BaseModel):
    title: str | None = None
    department: str | None = None
    location: str | None = None
    employment_type: EmploymentType | None = None
    description: str | None = None
    required_skills: list[str] | None = None
    min_experience_years: float | None = None
    status: JobStatus | None = None


class JobRead(JobBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_by: UUID | None = None
    created_at: datetime
    updated_at: datetime | None = None
