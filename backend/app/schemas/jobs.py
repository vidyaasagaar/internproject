from pydantic import BaseModel, Field


class RankedCandidateRead(BaseModel):
    id: str
    name: str
    email: str | None = None
    skills: list[str] = Field(default_factory=list)
    match_percentage: float
    matched_skills: list[str] = Field(default_factory=list)
    missing_skills: list[str] = Field(default_factory=list)


class RankedCandidatesResponse(BaseModel):
    job_id: str
    job_title: str | None = None
    candidates: list[RankedCandidateRead] = Field(default_factory=list)
