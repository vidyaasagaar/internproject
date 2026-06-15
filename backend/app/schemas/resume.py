from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from app.core.enums import ResumeParsingStatus


class ResumeBase(BaseModel):
    candidate_id: UUID
    file_name: str
    file_path: str
    file_type: str | None = None
    raw_text: str | None = None
    parsed_data: dict = Field(default_factory=dict)
    parsing_status: ResumeParsingStatus = ResumeParsingStatus.PENDING
    parser_version: str | None = None


class ResumeCreate(ResumeBase):
    pass


class ResumeUpdate(BaseModel):
    raw_text: str | None = None
    parsed_data: dict | None = None
    parsing_status: ResumeParsingStatus | None = None
    parser_version: str | None = None
    processed_at: datetime | None = None


class ResumeRead(ResumeBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    uploaded_at: datetime
    processed_at: datetime | None = None
