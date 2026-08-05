import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { CTASection } from "@/components/sections/cta-section";
import { TechStackSection } from "@/components/sections/tech-stack";
import { ServicesClient } from "@/components/sections/services-client";

export const metadata: Metadata = {
  title: "Services | Cloud Engineering & Platform Optimization",
  description:
    "Cloud migration, DevOps, platform engineering, SRE, AI infrastructure, security, cost optimization, and managed services.",
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <PageHeader
        eyebrow="Enterprise Services"
        title="Cloud engineering, end to end"
        description="From the first landing zone to 24×7 autonomous operations."
      />

      <ServicesClient />

      <TechStackSection />
      <CTASection />
    </main>
  );
}