import { useState } from "react";

import { uploadResume } from "../../services/api";

export default function ResumeUploadForm() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadResult, setUploadResult] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    setUploadError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      setUploadError("Please choose a PDF resume first.");
      return;
    }

    setIsUploading(true);
    setUploadError("");

    try {
      const result = await uploadResume(selectedFile);
      setUploadResult(result);
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-10">
      <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-card backdrop-blur-sm lg:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-pine/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-pine">
              Resume Intake
            </p>
            <h2 className="font-display text-3xl text-ink">Upload a candidate resume for parsing</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              This form sends the PDF directly to your FastAPI endpoint, then displays the
              extracted email, phone number, and detected skills from the parser response.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50/80 px-6 py-8 text-center transition hover:border-coral hover:bg-coral/5">
                <span className="text-sm font-semibold text-slate-700">
                  {selectedFile ? selectedFile.name : "Click to choose a PDF resume"}
                </span>
                <span className="mt-2 text-xs text-slate-500">
                  PDF only. The file will be posted to `/api/upload-resume`.
                </span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {uploadError ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {uploadError}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isUploading}
                className="inline-flex items-center justify-center rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c85d3d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isUploading ? "Uploading..." : "Upload Resume"}
              </button>
            </form>
          </div>

          <div className="rounded-[1.75rem] bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl">Parsed Result</h3>
              {uploadResult ? (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
                  Live Response
                </span>
              ) : null}
            </div>

            {uploadResult ? (
              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">File</p>
                  <p className="mt-2 text-sm text-slate-100">{uploadResult.file_name}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Email</p>
                    <p className="mt-2 text-sm text-slate-100">
                      {uploadResult.extracted_data.email || "Not found"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Phone</p>
                    <p className="mt-2 text-sm text-slate-100">
                      {uploadResult.extracted_data.phone_number || "Not found"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Skills</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {uploadResult.extracted_data.skills.length > 0 ? (
                      uploadResult.extracted_data.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-100"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-300">No skills detected yet.</span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                    Extracted Text Preview
                  </p>
                  <p className="mt-3 max-h-48 overflow-auto rounded-2xl bg-white/5 p-4 text-sm leading-6 text-slate-200">
                    {uploadResult.text || "No text extracted."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-[1.5rem] border border-dashed border-white/15 bg-white/5 p-6 text-sm leading-6 text-slate-300">
                Upload a resume to see the parsed response appear here.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
