
import Head from "next/head";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import FindColleges from "@/components/home/FindColleges";
import getAdmissionStats from "@/lib/data/admissions/getAdmissionStats";
import CollegeComparison from "@/components/home/CollegeComparison";
import ExploreColleges from "@/components/home/ExploreColleges";
import AdmissionAssistant from "@/components/home/AdmissionAssistant";
import BranchCareerGuidance from "@/components/home/BranchCareerGuidance";

export function getStaticProps() {
  const datasetStats = getAdmissionStats();

  return {
    props: {
      datasetStats,
    },
  };
}

export default function Home({ datasetStats }) {
  return (
    <>
      <Head>
        <title>ClgWise | AI-Powered College Discovery</title>
        <meta
          name="description"
          content="Discover Maharashtra engineering colleges with AI-powered admission insights and official CET Cell cutoff data."
        />
      </Head>

      <main className="min-h-screen bg-[#101820]">
      <Navbar />
<Hero stats={datasetStats} />
<FindColleges />
<ExploreColleges />
<CollegeComparison />
<AdmissionAssistant />
<BranchCareerGuidance />
  
</main>
    </>
  );
}
