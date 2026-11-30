
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import CollegeDetails from "../../components/college/CollegeDetails";
import Link from "next/link";

export default function CollegeDetailsPage() {
  const router = useRouter();
  const { instituteCode } = router.query;

  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!router.isReady || !instituteCode) return;

    const controller = new AbortController();

    async function fetchCollege() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/colleges/${encodeURIComponent(instituteCode)}`,
          { signal: controller.signal }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || "Unable to load college details.");
        }

        setCollege(data.college);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCollege();

    return () => controller.abort();
  }, [router.isReady, instituteCode]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
        Loading college details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center">
        <h1 className="text-2xl font-bold text-white">
          College Not Found
        </h1>
        <p className="mt-3 text-slate-400">{error}</p>
      <Link
  href="/#explore-colleges"
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          Back to Explore Colleges
          </Link>
      </div>
    );
  }

  return <CollegeDetails college={college} />;
}
