import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { pagePath } from "@/lib/site-config";
import { Hero } from "./_components/Hero";
import { Achievements } from "./_components/Achievements";
import { PageNav } from "./_components/PageNav";
import { DecideSection } from "./_components/DecideSection";
import { CoursesSection } from "./_components/CoursesSection";
import { EntrySection } from "./_components/EntrySection";
import { CostsSection } from "./_components/CostsSection";
import { ScholarshipsSection } from "./_components/ScholarshipsSection";
import { ApplySection } from "./_components/ApplySection";
import { VisaSection } from "./_components/VisaSection";
import { LifeSection } from "./_components/LifeSection";
import { GraduationSection } from "./_components/GraduationSection";
import { LumosSection } from "./_components/LumosSection";
import { FaqSection } from "./_components/FaqSection";
import { EnquirySection } from "./_components/EnquirySection";
import { JsonLd } from "./_components/JsonLd";

// DRAFT SEO title and description: not supplied in the content document. Listed in CONTENT_CHECKLIST.md for approval.
const title = "Study in Australia from Bangladesh: Courses, Costs & Visa | Lumos Global";
const description =
  "Plan your study in Australia from Bangladesh: choose a CRICOS course, check entry and English scores, budget in AUD and taka, and apply step by step.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pagePath },
  openGraph: {
    title,
    description,
    url: pagePath,
    type: "article",
    siteName: "Lumos Global",
    images: [{ url: "/images/photos/hero-sydney-students.jpg", width: 1080, height: 720, alt: "International students by Sydney Harbour" }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function StudyInAustraliaPage() {
  return (
    <>
      <JsonLd />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Achievements />
        <PageNav />
        <DecideSection />
        <CoursesSection />
        <EntrySection />
        <CostsSection />
        <ScholarshipsSection />
        <ApplySection />
        <VisaSection />
        <LifeSection />
        <GraduationSection />
        <LumosSection />
        <FaqSection />
        <EnquirySection />
      </main>
      <SiteFooter />
      <MobileCtaBar />
    </>
  );
}
