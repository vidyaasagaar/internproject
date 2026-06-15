from __future__ import annotations

import re

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from app.services.resume_parser import SKILL_VOCABULARY


def normalize_skill(skill: str) -> str:
    return re.sub(r"\s+", " ", skill.strip().lower())


def extract_required_skills(job_description: str) -> list[str]:
    """
    Infer which known skills are explicitly mentioned in the job description.
    """
    jd_lower = job_description.lower()
    matched = {
        normalize_skill(skill)
        for skill in SKILL_VOCABULARY
        if normalize_skill(skill) and normalize_skill(skill) in jd_lower
    }
    return sorted(matched)


def calculate_skill_overlap(job_description: str, candidate_skills: list[str]) -> tuple[float, list[str], list[str]]:
    normalized_candidate_skills = {
        normalize_skill(skill) for skill in candidate_skills if normalize_skill(skill)
    }
    required_job_skills = extract_required_skills(job_description)

    if not required_job_skills:
        return 0.0, [], []

    overlapping_skills = sorted(set(required_job_skills) & normalized_candidate_skills)
    overlap_count = len(overlapping_skills)
    overlap_score = overlap_count / len(required_job_skills)
    missing_skills = sorted(set(required_job_skills) - normalized_candidate_skills)

    return overlap_score, overlapping_skills, missing_skills


def calculate_text_similarity(job_description: str, candidate_skills: list[str]) -> float:
    candidate_profile = " ".join(candidate_skills).strip()
    if not job_description.strip() or not candidate_profile:
        return 0.0

    vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
    tfidf_matrix = vectorizer.fit_transform([job_description, candidate_profile])
    similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
    return float(similarity)


def calculate_match_score(job_description: str, candidate_skills: list[str]) -> dict:
    skill_overlap_score, matched_skills, missing_skills = calculate_skill_overlap(
        job_description=job_description,
        candidate_skills=candidate_skills,
    )
    semantic_similarity = calculate_text_similarity(
        job_description=job_description,
        candidate_skills=candidate_skills,
    )

    weighted_score = (skill_overlap_score * 0.7) + (semantic_similarity * 0.3)
    match_percentage = round(weighted_score * 100, 2)

    return {
        "match_percentage": match_percentage,
        "skill_overlap_score": round(skill_overlap_score * 100, 2),
        "semantic_similarity_score": round(semantic_similarity * 100, 2),
        "matched_skills": matched_skills,
        "candidate_skills": sorted({normalize_skill(skill) for skill in candidate_skills if skill.strip()}),
        "missing_skills": missing_skills,
    }
