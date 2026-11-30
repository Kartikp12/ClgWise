
const masterDataset = require("../../../lib/data/admissions/2026-27/master-colleges.json");

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    return res.status(405).json({
      success: false,
      error: "Method not allowed. Use GET.",
    });
  }

  const { instituteCode } = req.query;

  if (!instituteCode || typeof instituteCode !== "string") {
    return res.status(400).json({
      success: false,
      error: "A valid institute code is required.",
    });
  }

  const normalizedCode = instituteCode.trim().toUpperCase();

  const institutes = Array.isArray(masterDataset.institutes)
    ? masterDataset.institutes
    : [];

  const institute = institutes.find(
    (item) =>
      String(item.instituteCode || "").trim().toUpperCase() ===
      normalizedCode
  );

  if (!institute) {
    return res.status(404).json({
      success: false,
      error: `College with institute code ${normalizedCode} was not found.`,
    });
  }

  const courses = Array.isArray(institute.courses)
    ? institute.courses
    : [];

  const college = {
    instituteCode: String(institute.instituteCode),
    instituteName: institute.instituteName || "Unknown college",
    cutoffAvailable: institute.cutoffAvailable === true,
    cutoffRound: institute.cutoffRound || "CAP Round I",
    academicYear: masterDataset.metadata?.academicYear || "2026-27",
    totalBranches: courses.length,
    courses: courses.map((course) => ({
      courseCode: course.courseCode || null,
      branch: course.branch || "Unknown branch",
      status: course.status || null,
      homeUniversity: course.homeUniversity || null,
      cutoffRecords: Array.isArray(course.cutoffRecords)
        ? course.cutoffRecords
        : [],
    })),
  };

  return res.status(200).json({
    success: true,
    college,
  });
}
