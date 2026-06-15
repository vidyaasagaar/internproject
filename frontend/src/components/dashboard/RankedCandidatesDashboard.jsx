import { useEffect, useState } from "react";

import { fetchRankedCandidates } from "../../services/api";

function CandidateRow({ candidate, index }) {
  return (
    <div className="grid gap-3 rounded-[1.5rem] border border-white/60 bg-white/80 p-4 shadow-card sm:grid-cols-[64px_1.6fr_1fr_120px] sm:items-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white">
        {index + 1}
      </div>

      <div>
        <h3 className="font-display text-xl text-ink">{candidate.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{candidate.email || "No email available"}</p>
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Top Skills</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {(candidate.skills || []).slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-pine"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="sm:text-right">
        <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Match Score</p>
        <p className="mt-2 text-3xl font-semibold text-ink">{candidate.match_percentage}%</p>
      </div>
    </div>
  );
}

export default function RankedCandidatesDashboard({ jobId }) {
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshToken, setRefreshToken] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadCandidates() {
      setIsLoading(true);
      setError("");

      try {
        const data = await fetchRankedCandidates(jobId);
        if (!cancelled) {
          setCandidates(data.candidates || []);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError.message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadCandidates();

    return () => {
      cancelled = true;
    };
  }, [jobId, refreshToken]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
      <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-card backdrop-blur-sm lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              Candidate Ranking
            </p>
            <h2 className="font-display text-3xl text-ink">Top ranked candidates for job {jobId}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              This dashboard calls the FastAPI backend and lists candidates ranked for a
              specific job opening.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRefreshToken((value) => value + 1)}
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Refresh
          </button>
        </div>

        {isLoading ? (
          <div className="mt-6 rounded-[1.5rem] bg-slate-50 p-6 text-sm text-slate-500">
            Loading ranked candidates...
          </div>
        ) : null}

        {!isLoading && error ? (
          <div className="mt-6 rounded-[1.5rem] border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-800">
            {error}
            <div className="mt-2">
              Expected backend route: <code>GET /api/v1/jobs/{jobId}/ranked-candidates</code>
            </div>
          </div>
        ) : null}

        {!isLoading && !error ? (
          <div className="mt-6 space-y-4">
            {candidates.length > 0 ? (
              candidates.map((candidate, index) => (
                <CandidateRow key={candidate.id || `${candidate.name}-${index}`} candidate={candidate} index={index} />
              ))
            ) : (
              <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500">
                No ranked candidates were returned for this job.
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
