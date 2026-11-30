import Link from "next/link";

export default function CollegeDetails({ college }) {
    if (!college) return null;
  
    const {
      instituteName,
      instituteCode,
      cutoffAvailable,
      academicYear,
      cutoffRound,
      totalBranches,
      courses = [],
    } = college;
  
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <div className="mb-6 text-sm text-slate-400">
          <Link href="/">Home</Link>
          <Link href="/#explore-colleges">Explore Colleges</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-200">College Details</span>
          </div>
  
          {/* College Overview */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="mb-3 text-sm font-medium text-blue-400">
                  INSTITUTE CODE: {instituteCode}
                </p>
  
                <h1 className="max-w-4xl text-2xl font-bold leading-tight sm:text-3xl">
                  {instituteName}
                </h1>
  
                <p className="mt-3 text-sm text-slate-400">
                  Academic Year: {academicYear} · {cutoffRound}
                </p>
              </div>
  
              <span
                className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${
                  cutoffAvailable
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-amber-500/10 text-amber-400"
                }`}
              >
                {cutoffAvailable
                  ? "Cutoff Data Available"
                  : "Cutoff Data Unavailable"}
              </span>
            </div>
  
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                <p className="text-sm text-slate-400">Total Branches</p>
                <p className="mt-2 text-3xl font-bold">{totalBranches}</p>
              </div>
  
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                <p className="text-sm text-slate-400">Institute Code</p>
                <p className="mt-2 text-3xl font-bold">{instituteCode}</p>
              </div>
            </div>
          </section>
  
          {/* Branches */}
          <section className="mt-10">
            <div className="mb-6">
              <h2 className="text-xl font-bold sm:text-2xl">
                Courses & Branches
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                All available courses and their category-wise cutoff records.
              </p>
            </div>
  
            {courses.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                No course information available.
              </div>
            ) : (
              <div className="space-y-5">
                {courses.map((course, index) => {
                  const records = Array.isArray(course.cutoffRecords)
                    ? course.cutoffRecords
                    : [];
  
                  return (
                    <article
                      key={`${course.courseCode || "course"}-${index}`}
                      className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
                    >
                      <div className="border-b border-slate-800 p-5 sm:p-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="text-xs font-medium text-blue-400">
                              COURSE CODE: {course.courseCode || "N/A"}
                            </p>
  
                            <h3 className="mt-2 text-lg font-semibold">
                              {course.branch}
                            </h3>
  
                            <p className="mt-2 text-sm text-slate-400">
                              Home University: {course.homeUniversity || "N/A"}
                            </p>
                          </div>
  
                          {course.status && (
                            <span className="w-fit rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                              {course.status}
                            </span>
                          )}
                        </div>
                      </div>
  
                      <div className="p-5 sm:p-6">
                        <div className="mb-4 flex items-center justify-between">
                          <h4 className="font-semibold">Cutoff Records</h4>
                          <span className="text-xs text-slate-400">
                            {records.length} records
                          </span>
                        </div>
  
                        {records.length === 0 ? (
                          <p className="rounded-lg bg-slate-950 p-4 text-sm text-slate-400">
                            No cutoff records available for this branch.
                          </p>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full min-w-[520px] text-left text-sm">
                              <thead>
                                <tr className="border-b border-slate-800 text-xs uppercase text-slate-400">
                                  <th className="px-4 py-3 font-medium">
                                    Category
                                  </th>
                                  <th className="px-4 py-3 font-medium">
                                    Merit Number
                                  </th>
                                  <th className="px-4 py-3 font-medium">
                                    Percentile
                                  </th>
                                </tr>
                              </thead>
  
                              <tbody>
                                {records.map((record, recordIndex) => (
                                  <tr
                                    key={`${record.category || "category"}-${recordIndex}`}
                                    className="border-b border-slate-800/70 last:border-0 hover:bg-slate-800/40"
                                  >
                                    <td className="px-4 py-3 font-medium text-white">
                                      {record.category || "N/A"}
                                    </td>
                                    <td className="px-4 py-3 text-slate-300">
                                      {record.meritNumber ?? "N/A"}
                                    </td>
                                    <td className="px-4 py-3 font-semibold text-blue-400">
                                      {record.percentile ?? "N/A"}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
  
          {/* Data Disclaimer */}
          <section className="mt-10 rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
            <h3 className="font-semibold text-amber-300">Data Disclaimer</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              The cutoff information displayed here is historical data for the
              {` ${academicYear} `} {cutoffRound}. These figures are for reference
              only and do not guarantee admission in future CAP rounds or
              admission cycles. Availability of cutoff records does not represent
              current seat availability.
            </p>
          </section>
        </div>
      </main>
    );
  }
  