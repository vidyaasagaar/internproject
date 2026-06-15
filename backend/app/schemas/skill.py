from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.core.enums import SkillCategory, SkillSource


class SkillBase(BaseModel):
    name: str
    category: SkillCategory = SkillCategory.OTHER


class SkillCreate(SkillBase):
    pass


class SkillRead(SkillBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_at: datetime


class CandidateSkillRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    candidate_id: UUID
    skill_id: UUID
    proficiency_score: float | None = None
    years_experience: float | None = None
    source: SkillSource
    created_at: datetime


class JobSkillRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    job_id: UUID
    skill_id: UUID
    is_required: bool
    weight: float | None = None
    created_at: datetime
