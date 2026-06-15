from __future__ import annotations

from app.services.matching import calculate_match_score


MOCK_JOBS = {
    "job-123": {
        "id": "job-123",
        "title": "Full Stack Intern",
        "description": (
            "We are hiring a Full Stack Intern with Python, FastAPI, React, "
            "PostgreSQL, Docker, Git, and Tailwind CSS experience. Exposure to AWS "
            "and REST API development is a plus."
        ),
    }
}


MOCK_CANDIDATES = [
    {
        "id": "cand-101",
        "name": "Priya Nair",
        "email": "priya.nair@example.com",
        "skills": ["Python", "FastAPI", "PostgreSQL", "Docker", "Git"],
    },
    {
        "id": "cand-102",
        "name": "Aarav Mehta",
        "email": "aarav.mehta@example.com",
        "skills": ["React", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
    },
    {
        "id": "cand-103",
        "name": "Rohan Iyer",
        "email": "rohan.iyer@example.com",
        "skills": ["Python", "React", "REST API", "AWS", "Docker"],
    },
    {
        "id": "cand-104",
        "name": "Diya Kapoor",
        "email": "diya.kapoor@example.com",
        "skills": ["NLP", "PyTorch", "spaCy", "Python", "Git"],
    },
]


def get_ranked_candidates(job_id: str) -> dict:
    job = MOCK_JOBS.get(job_id)
    if not job:
        return {"job_id": job_id, "job_title": None, "candidates": []}

    ranked_candidates = []
    for candidate in MOCK_CANDIDATES:
        score = calculate_match_score(
            job_description=job["description"],
            candidate_skills=candidate["skills"],
        )
        ranked_candidates.append(
            {
                "id": candidate["id"],
                "name": candidate["name"],
                "email": candidate["email"],
                "skills": candidate["skills"],
                "match_percentage": score["match_percentage"],
                "matched_skills": score["matched_skills"],
                "missing_skills": score["missing_skills"],
            }
        )

    ranked_candidates.sort(key=lambda candidate: candidate["match_percentage"], reverse=True)

    return {
        "job_id": job["id"],
        "job_title": job["title"],
        "candidates": ranked_candidates,
    }
