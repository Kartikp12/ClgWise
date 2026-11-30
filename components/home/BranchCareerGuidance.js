
import { useState } from "react";
import {
  Sparkles,
  GitCompareArrows,
  Compass,
  BriefcaseBusiness,
  UserRound,
  LoaderCircle,
  ArrowRight,
} from "lucide-react";

const ACTIONS = [
  { id: "explore", label: "Explore Branch", icon: Compass },
  { id: "compare", label: "Compare Branches", icon: GitCompareArrows },
  { id: "career", label: "Career Paths", icon: BriefcaseBusiness },
  { id: "personalized", label: "Personalized", icon: UserRound },
];

export default function BranchCareerGuidance() {
  const [action, setAction] = useState("explore");
  const [branches, setBranches] = useState("");
  const [interests, setInterests] = useState("");
  const [strengths, setStrengths] = useState("");
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const needsBranches = ["explore", "compare", "career"].includes(action);
  const isPersonalized = action === "personalized";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setResult(null);

    const selectedBranches = branches
      .split(",")
      .map((branch) => branch.trim())
      .filter(Boolean);

    if (action === "explore" || action === "career") {
      if (selectedBranches.length !== 1) {
        setError("Please enter exactly one engineering branch.");
        return;
      }
    }

    if (action === "compare") {
      if (selectedBranches.length < 2 || selectedBranches.length > 4) {
        setError("Please enter between 2 and 4 branches to compare.");
        return;
      }
    }

    if (isPersonalized && (!interests.trim() || !strengths.trim())) {
      setError("Please describe your interests and strengths.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/ai/branch-career-guidance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action,
          branches: selectedBranches,
          ...(isPersonalized && {
            interests: interests.trim(),
            strengths: strengths.trim(),
          }),
          ...(question.trim() && { question: question.trim() }),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.status !== "completed") {
        throw new Error(
          data.errors?.join(" ") ||
          data.message ||
          "Unable to generate guidance. Please try again."
        );
      }

      setResult(data);
    } catch (requestError) {
      setError(
        requestError.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#101820] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#4D8DFF]";

  const labelClass = "text-sm font-semibold text-slate-200";

  return (
    <section
      id="branch-career-guidance"
      className="relative overflow-hidden bg-[#111c27] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#4D8DFF]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4D8DFF]/20 bg-[#4D8DFF]/10 px-4 py-2">
            <Sparkles size={15} className="text-[#7DA5FF]" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#7DA5FF]">
              AI Branch & Career Intelligence
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Discover your engineering
            <span className="block text-[#D6F36A]">
              path with confidence.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
            Explore engineering branches, compare disciplines,
            understand career opportunities and discover paths
            aligned with your interests.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-[#172430]/95 p-5 shadow-2xl shadow-black/20 sm:p-8 lg:p-10"
        >
          <h3 className="mb-5 font-semibold text-white">
            What would you like to explore?
          </h3>

          {/* Action selector */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {ACTIONS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setAction(id);
                  setError("");
                  setResult(null);
                }}
                className={`flex min-h-24 flex-col items-center justify-center gap-3 rounded-xl border p-3 text-center transition ${
                  action === id
                    ? "border-[#4D8DFF] bg-[#4D8DFF]/10 text-white"
                    : "border-white/10 bg-[#101820] text-slate-400 hover:border-white/30 hover:text-white"
                }`}
              >
                <Icon
                  size={21}
                  className={action === id ? "text-[#7DA5FF]" : ""}
                />
                <span className="text-xs font-semibold">{label}</span>
              </button>
            ))}
          </div>

          {/* Branch input */}
          {needsBranches && (
            <div className="mt-8">
              <label className={labelClass}>
                {action === "compare"
                  ? "Engineering Branches"
                  : "Engineering Branch"}
              </label>

              <input
                type="text"
                value={branches}
                onChange={(event) => setBranches(event.target.value)}
                placeholder={
                  action === "compare"
                    ? "Computer Engineering, Mechanical Engineering, IT"
                    : "Example: Computer Engineering"
                }
                className={inputClass}
              />

              <p className="mt-2 text-xs text-slate-500">
                {action === "compare"
                  ? "Enter 2 to 4 branches, separated by commas."
                  : "Enter one engineering branch."}
              </p>
            </div>
          )}

          {/* Personalized inputs */}
          {isPersonalized && (
            <div className="mt-8 space-y-5">
              <div>
                <label className={labelClass}>
                  Your Interests
                </label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={interests}
                  onChange={(event) => setInterests(event.target.value)}
                  placeholder="Example: I enjoy programming, building applications, AI and solving technical problems..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Your Strengths
                </label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={strengths}
                  onChange={(event) => setStrengths(event.target.value)}
                  placeholder="Example: Logical thinking, problem solving, creativity and learning new technologies..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Preferred Branches
                  <span className="ml-2 font-normal text-slate-500">
                    (Optional)
                  </span>
                </label>
                <input
                  type="text"
                  value={branches}
                  onChange={(event) => setBranches(event.target.value)}
                  placeholder="Example: Computer Engineering, IT"
                  className={inputClass}
                />
                <p className="mt-2 text-xs text-slate-500">
                  Separate multiple branches with commas.
                </p>
              </div>
            </div>
          )}

          {/* Additional question */}
          <div className="mt-8">
            <label className={labelClass}>
              Additional Question
              <span className="ml-2 font-normal text-slate-500">
                (Optional)
              </span>
            </label>

            <textarea
              rows={3}
              maxLength={1000}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Anything specific you want to understand?"
              className={`${inputClass} resize-y`}
            />
          </div>

          {/* Error */}
          {error && (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-300"
            >
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#4D8DFF] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#3678E8] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Generating Guidance...
              </>
            ) : (
              <>
                Generate AI Guidance
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Result */}
        {result && (
          <div className="mt-8 rounded-3xl border border-[#D6F36A]/20 bg-[#172430] p-5 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D6F36A]/10 text-[#D6F36A]">
                <Sparkles size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Your AI Guidance
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {result.action} · {result.model}
                </p>
              </div>
            </div>

            <div className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-300">
              {result.guidance}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs leading-6 text-slate-500">
                {result.disclaimer}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
