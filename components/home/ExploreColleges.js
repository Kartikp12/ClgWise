
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Building2,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

const ITEMS_PER_PAGE = 12;

export default function ExploreColleges() {
  const [colleges, setColleges] = useState([]);
  const [search, setSearch] = useState("");
  const [cutoffFilter, setCutoffFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchColleges() {
      try {
        const response = await fetch("/api/colleges");
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || "Unable to load colleges.");
        }

        if (active) {
          setColleges(data.colleges || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load colleges.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchColleges();

    return () => {
      active = false;
    };
  }, []);

  const filteredColleges = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = colleges.filter((college) => {
      const matchesSearch =
        college.instituteName.toLowerCase().includes(query) ||
        college.instituteCode.toLowerCase().includes(query);

      const matchesCutoff =
        cutoffFilter === "all" ||
        (cutoffFilter === "available" && college.cutoffAvailable) ||
        (cutoffFilter === "unavailable" && !college.cutoffAvailable);

      return matchesSearch && matchesCutoff;
    });

    result.sort((a, b) => {
      if (sortBy === "name-asc") {
        return a.instituteName.localeCompare(b.instituteName);
      }

      if (sortBy === "name-desc") {
        return b.instituteName.localeCompare(a.instituteName);
      }

      if (sortBy === "code") {
        return a.instituteCode.localeCompare(b.instituteCode);
      }

      return 0;
    });

    return result;
  }, [colleges, search, cutoffFilter, sortBy]);

  const totalPages = Math.ceil(
    filteredColleges.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const visibleColleges = filteredColleges.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value) => {
    setCutoffFilter(value);
    setCurrentPage(1);
  };

  const handleSort = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  return (
    <section
      id="explore-colleges"
      className="relative overflow-hidden bg-[#101820] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#4D8DFF]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4D8DFF]/20 bg-[#4D8DFF]/10 px-4 py-2">
            <GraduationCap size={16} className="text-[#7DA5FF]" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#7DA5FF]">
              Maharashtra College Directory
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Explore engineering
            <span className="block text-[#D6F36A]">
              colleges.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
            Discover engineering institutes across Maharashtra
            using official CET Cell admission data.
          </p>
        </div>

        {/* Directory container */}
        <div className="rounded-3xl border border-white/10 bg-[#172430]/90 p-5 sm:p-8 lg:p-10">
          {/* Statistics */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-400">
                Institutes in directory
              </p>
              <p className="mt-1 text-3xl font-bold text-white tabular-nums">
                {loading ? "..." : colleges.length}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#101820] px-4 py-3">
              <p className="text-xs text-slate-500">
                Matching colleges
              </p>
              <p className="mt-1 text-lg font-semibold text-[#D6F36A] tabular-nums">
                {loading ? "..." : filteredColleges.length}
              </p>
            </div>
          </div>

          {/* Search and filters */}
          <div className="grid gap-4 lg:grid-cols-[1fr_220px_220px]">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => handleSearch(event.target.value)}
                placeholder="Search college name or institute code..."
                className="w-full rounded-xl border border-white/10 bg-[#101820] py-4 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#4D8DFF]"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <select
                value={cutoffFilter}
                onChange={(event) => handleFilter(event.target.value)}
                className="w-full appearance-none rounded-xl border border-white/10 bg-[#101820] px-4 py-4 pl-10 text-sm text-slate-300 outline-none focus:border-[#4D8DFF]"
              >
                <option value="all">All colleges</option>
                <option value="available">Cutoff available</option>
                <option value="unavailable">Cutoff unavailable</option>
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(event) => handleSort(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#101820] px-4 py-4 text-sm text-slate-300 outline-none focus:border-[#4D8DFF]"
            >
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="code">Institute code</option>
            </select>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <LoaderCircle
                size={32}
                className="animate-spin text-[#7DA5FF]"
              />
              <p className="mt-4 text-sm text-slate-400">
                Loading college directory...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div
              role="alert"
              className="mt-8 flex items-center gap-3 rounded-xl border border-rose-400/20 bg-rose-400/10 p-5 text-sm text-rose-300"
            >
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          {/* College cards */}
          {!loading && !error && (
            <>
              {visibleColleges.length > 0 ? (
                <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {visibleColleges.map((college) => (
                    <article
                      key={college.instituteCode}
                      className="group rounded-2xl border border-white/10 bg-[#101820] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#4D8DFF]/40 hover:shadow-xl hover:shadow-black/20"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4D8DFF]/10 text-[#7DA5FF] transition-colors group-hover:bg-[#4D8DFF]/20">
                          <Building2 size={21} />
                        </div>

                        <span
                          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold ${
                            college.cutoffAvailable
                              ? "bg-emerald-400/10 text-emerald-300"
                              : "bg-amber-400/10 text-amber-300"
                          }`}
                        >
                          <CheckCircle2 size={12} />
                          {college.cutoffAvailable
                            ? "Cutoff available"
                            : "No cutoff data"}
                        </span>
                      </div>

                      <h3 className="mt-5 min-h-[52px] text-base font-semibold leading-6 text-white">
                        {college.instituteName}
                      </h3>

                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-slate-500">
                            Institute code
                          </p>
                          <p className="mt-1 text-sm font-semibold text-slate-300">
                            {college.instituteCode}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-[10px] uppercase tracking-wider text-slate-500">
                            Branches
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#D6F36A]">
                            {college.totalBranches}
                          </p>
                        </div>
                      </div>


                      <a
                        href={`/colleges/${encodeURIComponent(
                          college.instituteCode
                        )}`}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#4D8DFF]/30 bg-[#4D8DFF]/10 px-4 py-3 text-sm font-semibold text-[#9DBBFF] transition hover:border-[#4D8DFF] hover:bg-[#4D8DFF]/20"
                      >
                        View College Details
                        <span aria-hidden="true">→</span>
                      </a>

                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-white/10 px-5 py-16 text-center">
                  <Search
                    size={30}
                    className="mx-auto text-slate-500"
                  />
                  <p className="mt-4 font-medium text-white">
                    No colleges found
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    Try another college name or change your filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setCutoffFilter("all");
                      setSortBy("name-asc");
                      setCurrentPage(1);
                    }}
                    className="mt-5 rounded-xl bg-[#4D8DFF]/10 px-5 py-2.5 text-sm font-semibold text-[#9DBBFF] transition hover:bg-[#4D8DFF]/20"
                  >
                    Clear filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {filteredColleges.length > 0 && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <p className="text-xs text-slate-400">
                    Showing{" "}
                    {startIndex + 1}–
                    {Math.min(
                      startIndex + ITEMS_PER_PAGE,
                      filteredColleges.length
                    )}{" "}
                    of {filteredColleges.length} colleges
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() =>
                        setCurrentPage((page) => Math.max(1, page - 1))
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Previous page"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <span className="min-w-20 text-center text-sm text-slate-300">
                      Page {currentPage} / {totalPages}
                    </span>

                    <button
                      type="button"
                      disabled={currentPage >= totalPages}
                      onClick={() =>
                        setCurrentPage((page) =>
                          Math.min(totalPages, page + 1)
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Next page"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <p className="mt-5 text-center text-xs leading-6 text-slate-500">
          College information is based on the available 2026–27
          Maharashtra CET Cell dataset. Missing cutoff data does not
          mean that an institute has no admission seats.
        </p>
      </div>
    </section>
  );
}
