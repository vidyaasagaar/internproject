import { useState } from "react";

import { MOCK_CANDIDATES, PIPELINE_COLUMNS } from "../../data/mockCandidates";
import PipelineColumn from "./PipelineColumn";

function moveCandidate(candidates, candidateId, nextStage) {
  return candidates.map((candidate) =>
    candidate.id === candidateId ? { ...candidate, stage: nextStage } : candidate
  );
}

export default function HiringPipelineBoard() {
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES);
  const [activeDragId, setActiveDragId] = useState(null);

  const handleDragStart = (event, candidateId) => {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", candidateId);
    setActiveDragId(candidateId);
  };

  const handleDropCard = (nextStage) => {
    if (!activeDragId) return;
    setCandidates((current) => moveCandidate(current, activeDragId, nextStage));
    setActiveDragId(null);
  };

  const handleDragEnd = () => {
    setActiveDragId(null);
  };

  const totals = {
    candidates: candidates.length,
    shortlisted: candidates.filter((candidate) => candidate.stage !== "applied").length,
    avgScore:
      Math.round(
        candidates.reduce((sum, candidate) => sum + candidate.score, 0) / candidates.length
      ) || 0,
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(222,107,72,0.18),_transparent_30%),linear-gradient(180deg,_#f8f3eb_0%,_#eef6f4_100%)] px-4 py-8 text-ink sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 overflow-hidden rounded-[2rem] border border-white/60 bg-white/60 p-6 shadow-card backdrop-blur-sm lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                AI Recruitment Pipeline
              </p>
              <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
                Hiring board for tracking every candidate from first click to final offer.
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Drag candidate cards across the pipeline to simulate recruiter workflow. This
                mock view is ready to connect to your ATS API later.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-3xl bg-slate-900 px-4 py-4 text-white">
                <p className="text-xs uppercase tracking-[0.16em] text-slate-300">Total</p>
                <p className="mt-2 text-3xl font-semibold">{totals.candidates}</p>
              </div>
              <div className="rounded-3xl bg-sand px-4 py-4 text-slate-900">
                <p className="text-xs uppercase tracking-[0.16em] text-slate-600">Active</p>
                <p className="mt-2 text-3xl font-semibold">{totals.shortlisted}</p>
              </div>
              <div className="rounded-3xl bg-pine px-4 py-4 text-white">
                <p className="text-xs uppercase tracking-[0.16em] text-emerald-100">Avg Match</p>
                <p className="mt-2 text-3xl font-semibold">{totals.avgScore}%</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-5 xl:grid-cols-4">
          {PIPELINE_COLUMNS.map((column) => (
            <PipelineColumn
              key={column.id}
              column={column}
              candidates={candidates.filter((candidate) => candidate.stage === column.id)}
              onDropCard={handleDropCard}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              activeDragId={activeDragId}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
