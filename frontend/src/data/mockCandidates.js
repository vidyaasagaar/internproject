export const PIPELINE_COLUMNS = [
  { id: "applied", title: "Applied", accent: "bg-slate-700" },
  { id: "screening", title: "Screening", accent: "bg-amber-600" },
  { id: "interview", title: "Interview", accent: "bg-sky-700" },
  { id: "offered", title: "Offered", accent: "bg-emerald-700" },
];

export const MOCK_CANDIDATES = [
  {
    id: "cand-1",
    name: "Aarav Mehta",
    role: "Frontend Engineer",
    stage: "applied",
    score: 78,
    experience: "2.5 years",
    skills: ["React", "Tailwind", "TypeScript"],
  },
  {
    id: "cand-2",
    name: "Priya Nair",
    role: "Full Stack Intern",
    stage: "applied",
    score: 84,
    experience: "1 year",
    skills: ["FastAPI", "PostgreSQL", "Python"],
  },
  {
    id: "cand-3",
    name: "Rohan Iyer",
    role: "Backend Engineer",
    stage: "screening",
    score: 91,
    experience: "4 years",
    skills: ["Python", "Docker", "AWS"],
  },
  {
    id: "cand-4",
    name: "Diya Kapoor",
    role: "ML Engineer",
    stage: "interview",
    score: 88,
    experience: "3 years",
    skills: ["NLP", "PyTorch", "spaCy"],
  },
  {
    id: "cand-5",
    name: "Kabir Shah",
    role: "Product Designer",
    stage: "offered",
    score: 80,
    experience: "5 years",
    skills: ["Figma", "Design Systems", "Research"],
  },
];
