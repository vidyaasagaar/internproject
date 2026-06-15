from fastapi import APIRouter, HTTPException, status

from app.schemas.jobs import RankedCandidatesResponse
from app.services.jobs import MOCK_JOBS, get_ranked_candidates

router = APIRouter()


@router.get(
    "/jobs/{job_id}/ranked-candidates",
    response_model=RankedCandidatesResponse,
    status_code=status.HTTP_200_OK,
    summary="Get ranked candidates for a job",
)
def ranked_candidates(job_id: str) -> RankedCandidatesResponse:
    if job_id not in MOCK_JOBS:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")

    result = get_ranked_candidates(job_id)
    return RankedCandidatesResponse.model_validate(result)
