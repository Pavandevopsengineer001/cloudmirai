import type { Metadata } from 'next';
import { PageHeader } from '@/components/sections/page-header';
import { CTASection } from '@/components/sections/cta-section';
import { staffingModels, staffingRoles } from '@/config/site';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Staffing & Talent',
  description:
    'Senior cloud, DevOps, and SRE talent on demand — contract staffing, permanent hiring, project-based teams, and dedicated engineers.',
  alternates: { canonical: 'https://cloudmirai.com/staffing' },
};

export default function StaffingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Staffing & Talent"
        title="Senior cloud talent, when you need it"
        description="Access pre-vetted, senior cloud, DevOps, and SRE engineers — embedded into your team or delivered as a managed unit."
      />

      {/* Engagement Models */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {staffingModels.map((model) => (
              <div
                key={model.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-8"
              >
                <h2 className="text-xl font-bold">{model.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{model.description}</p>
                <ul className="mt-6 space-y-3">
                  {model.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Roles we staff</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Specialized talent for every layer of your platform
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {staffingRoles.map((role) => {
              const Icon = role.icon;
              return (
                <div key={role.title} className="rounded-xl border border-border bg-card p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{role.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{role.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {role.skills.map((s) => (
                      <span key={s} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {s}
                      </span>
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
