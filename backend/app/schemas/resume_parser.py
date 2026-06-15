from pydantic import BaseModel, Field


class ExtractedResumeData(BaseModel):
    email: str | None = None
    phone_number: str | None = None
    skills: list[str] = Field(default_factory=list)


class ResumeParserResponse(BaseModel):
    file_name: str
    text: str
    extracted_data: ExtractedResumeData
