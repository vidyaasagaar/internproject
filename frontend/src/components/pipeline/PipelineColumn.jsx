import CandidateCard from "./CandidateCard";

export default function PipelineColumn({
  column,
  candidates,
  onDropCard,
  onDragStart,
  onDragEnd,
  activeDragId,
}) {
  return (
    <section
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        onDropCard(column.id);
      }}
      className="flex min-h-[28rem] flex-col rounded-[2rem] border border-white/60 bg-white/50 p-4 backdrop-blur-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`h-3 w-3 rounded-full ${column.accent}`} />
          <h2 className="font-display text-xl text-ink">{column.title}</h2>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-600">
          {candidates.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4">
        {candidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            isDragging={activeDragId === candidate.id}
          />
        ))}

        {candidates.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/40 p-6 text-center text-sm text-slate-400">
            Drop a candidate here
          </div>
        ) : null}
      </div>
    </section>
  );
}
