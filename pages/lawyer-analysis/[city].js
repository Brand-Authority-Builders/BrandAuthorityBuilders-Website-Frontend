import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Head from "next/head";
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'

import { supabase } from "@/lib/supabase";

import AnalysisHero from "@/components/lawyer-analysis/AnalysisHero";
import CompetitorSection from "@/components/lawyer-analysis/CompetitorSection";
import RevenueOpportunity from "@/components/lawyer-analysis/RevenueOpportunity";
import GrowthOpportunities from "@/components/lawyer-analysis/GrowthOpportunities";
import CTASection from "@/components/lawyer-analysis/CTASection";
import LoadingScreen from "@/components/lawyer-analysis/LoadingScreen";
import SearchGrowthSection from "@/components/lawyer-analysis/SearchGrowthSection";

export default function LawyerAnalysisPage() {

  const router = useRouter();

  const { city } = router.query;

  const [report, setReport] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    if (!city) return;

    async function loadReport() {

      setLoading(true);

      const { data } = await supabase
        .from("city_reports")
        .select("*")
        .eq("city_slug", city)
        .single();

      setTimeout(() => {

        setReport(data);

        setLoading(false);

      }, 1800);

    }

    loadReport();

  }, [city]);

  if (loading || !report) {
    return <LoadingScreen />;
  }

  return (
    <>
    <Header/>
      <Head>
        <title>
          {report.city} Divorce Lawyer Market Analysis
        </title>

        <meta
          name="robots"
          content="noindex,nofollow"
        />
      </Head>

      <main className="bg-white text-black overflow-hidden">

        <AnalysisHero report={report} />

        <CompetitorSection report={report} />

        <SearchGrowthSection report={report} />

        <RevenueOpportunity report={report} />

        <GrowthOpportunities report={report} />

        <CTASection report={report} />

      </main>
      <Footer/>
    </>
  );
}