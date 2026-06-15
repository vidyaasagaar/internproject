import RankedCandidatesDashboard from "./components/dashboard/RankedCandidatesDashboard";
import HiringPipelineBoard from "./components/pipeline/HiringPipelineBoard";
import ResumeUploadForm from "./components/resumes/ResumeUploadForm";

export default function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(222,107,72,0.18),_transparent_30%),linear-gradient(180deg,_#f8f3eb_0%,_#eef6f4_100%)]">
      <header className="sticky top-0 z-20 border-b border-white/60 bg-white/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
          <div>
            <p className="font-display text-3xl text-ink">ResumX</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              AI Recruitment Dashboard
            </p>
          </div>
        </div>
      </header>

      <div className="space-y-10 pb-10">
        <ResumeUploadForm />
        <RankedCandidatesDashboard jobId="job-123" />
        <HiringPipelineBoard />
      </div>

      <footer className="border-t border-white/60 bg-slate-950 px-4 py-6 text-slate-200 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <p className="font-display text-2xl text-white">ResumX</p>
          <p className="text-sm text-slate-300">Created by vidyaasagaar</p>
        </div>
      </footer>
    </div>
  );
}
