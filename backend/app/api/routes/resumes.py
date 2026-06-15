from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.schemas.resume_parser import ResumeParserResponse
from app.services.resume_parser import parse_resume

router = APIRouter()


@router.post(
    "/upload-resume",
    response_model=ResumeParserResponse,
    status_code=status.HTTP_200_OK,
    summary="Upload and parse a resume PDF",
)
async def upload_resume(file: UploadFile = File(...)) -> ResumeParserResponse:
    if file.content_type not in {"application/pdf", "application/octet-stream"}:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please upload a valid PDF resume.",
        )

    file_bytes = await file.read()
    if not file_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )

    try:
        parsed = parse_resume(file_bytes=file_bytes, filename=file.filename or "resume.pdf")
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Resume parsing failed.",
        ) from exc

    return ResumeParserResponse.model_validate(parsed)
