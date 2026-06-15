from pydantic import BaseModel, Field


class SkillMatchRequest(BaseModel):
    job_description: str = Field(..., min_length=1)
    candidate_skills: list[str] = Field(default_factory=list)


class SkillMatchResponse(BaseModel):
    match_percentage: float
    skill_overlap_score: float
    semantic_similarity_score: float
    matched_skills: list[str] = Field(default_factory=list)
    candidate_skills: list[str] = Field(default_factory=list)
    missing_skills: list[str] = Field(default_factory=list)
