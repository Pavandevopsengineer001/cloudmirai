import type { Metadata } from 'next';
import { PageHeader } from '@/components/sections/page-header';
import { CTASection } from '@/components/sections/cta-section';
import { industries } from '@/config/site';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'Cloud engineering tailored to your industry — banking, healthcare, retail, telecom, manufacturing, insurance, government, startups, and SaaS.',
  alternates: { canonical: 'https://cloudmirai.com/industries' },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Cloud expertise, tuned to your industry"
        description="We understand the regulations, scale, and constraints of your sector — and engineer cloud platforms that meet them."
      />

      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.id}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold">{industry.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{industry.blurb}</p>

                  <div className="mt-6 space-y-2">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-destructive/80">
                      <AlertCircle className="h-3.5 w-3.5" />
                      Challenges
                    </p>
                    {industry.challenges.map((c) => (
                      <p key={c} className="text-sm text-muted-foreground">• {c}</p>
                    ))}
                  </div>

                  <div className="mt-5 space-y-2">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Our Solutions
                    </p>
                    {industry.solutions.map((s) => (
                      <p key={s} className="text-sm text-foreground/80">• {s}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
