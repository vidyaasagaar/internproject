from fastapi import APIRouter, status

from app.schemas.matching import SkillMatchRequest, SkillMatchResponse
from app.services.matching import calculate_match_score

router = APIRouter()


@router.post(
    "/match-skills",
    response_model=SkillMatchResponse,
    status_code=status.HTTP_200_OK,
    summary="Match candidate skills against a job description",
)
def match_skills(payload: SkillMatchRequest) -> SkillMatchResponse:
    result = calculate_match_score(
        job_description=payload.job_description,
        candidate_skills=payload.candidate_skills,
    )
    return SkillMatchResponse.model_validate(result)
