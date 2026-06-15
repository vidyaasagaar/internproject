function scoreTone(score) {
  if (score >= 85) return "bg-emerald-100 text-emerald-800";
  if (score >= 70) return "bg-amber-100 text-amber-800";
  return "bg-rose-100 text-rose-800";
}

export default function CandidateCard({ candidate, onDragStart, onDragEnd, isDragging }) {
  return (
    <article
      draggable
      onDragStart={(event) => onDragStart(event, candidate.id)}
      onDragEnd={onDragEnd}
      className={`cursor-grab rounded-3xl border border-white/70 bg-white p-4 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-xl active:cursor-grabbing ${
        isDragging ? "opacity-50" : "opacity-100"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg text-ink">{candidate.name}</h3>
          <p className="text-sm text-slate-500">{candidate.role}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${scoreTone(candidate.score)}`}
        >
          {candidate.score}% match
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <span>{candidate.experience}</span>
        <span className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-pine">
          Ready for review
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {candidate.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}
