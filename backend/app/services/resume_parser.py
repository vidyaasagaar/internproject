from __future__ import annotations

import re
from io import BytesIO

import pdfplumber
import spacy
from spacy.matcher import PhraseMatcher


SKILL_VOCABULARY = [
    "python",
    "java",
    "javascript",
    "typescript",
    "react",
    "node.js",
    "fastapi",
    "django",
    "flask",
    "sql",
    "postgresql",
    "mysql",
    "mongodb",
    "tailwind css",
    "html",
    "css",
    "git",
    "docker",
    "kubernetes",
    "aws",
    "azure",
    "gcp",
    "machine learning",
    "deep learning",
    "nlp",
    "pandas",
    "numpy",
    "scikit-learn",
    "tensorflow",
    "pytorch",
    "rest api",
]

EMAIL_REGEX = re.compile(r"\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b")
PHONE_REGEX = re.compile(
    r"(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}"
)


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extract text from an uploaded PDF."""
    pages_text: list[str] = []
    with pdfplumber.open(BytesIO(file_bytes)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text() or ""
            if page_text.strip():
                pages_text.append(page_text)
    return "\n".join(pages_text).strip()


def build_nlp_pipeline() -> tuple[spacy.Language, PhraseMatcher]:
    """
    Create a lightweight spaCy pipeline.

    We intentionally use a blank English pipeline so the endpoint works even if
    the larger `en_core_web_sm` model has not been downloaded yet.
    """
    nlp = spacy.blank("en")
    matcher = PhraseMatcher(nlp.vocab, attr="LOWER")
    matcher.add("SKILLS", [nlp.make_doc(skill) for skill in SKILL_VOCABULARY])
    nlp.add_pipe("sentencizer")
    return nlp, matcher


def normalize_phone(phone: str) -> str:
    phone = re.sub(r"\s+", " ", phone).strip()
    return phone


_NLP, _SKILL_MATCHER = build_nlp_pipeline()


def extract_entities(text: str, nlp: spacy.Language | None = None) -> dict:
    """Extract basic resume entities from plain text."""
    if not text.strip():
        return {
            "email": None,
            "phone_number": None,
            "skills": [],
        }

    nlp = nlp or _NLP
    doc = nlp(text)

    emails = EMAIL_REGEX.findall(text)
    phones = [normalize_phone(match.group(0)) for match in PHONE_REGEX.finditer(text)]

    skills = sorted({doc[start:end].text.strip() for _, start, end in _SKILL_MATCHER(doc)})

    return {
        "email": emails[0] if emails else None,
        "phone_number": phones[0] if phones else None,
        "skills": skills,
    }


def parse_resume(file_bytes: bytes, filename: str) -> dict:
    """End-to-end PDF parsing plus simple NLP entity extraction."""
    if not filename.lower().endswith(".pdf"):
        raise ValueError("Only PDF resumes are supported.")

    extracted_text = extract_text_from_pdf(file_bytes)
    entities = extract_entities(extracted_text)

    return {
        "file_name": filename,
        "text": extracted_text,
        "extracted_data": entities,
    }
