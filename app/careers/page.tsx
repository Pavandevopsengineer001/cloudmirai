import type { Metadata } from 'next';
import { PageHeader } from '@/components/sections/page-header';
import { CTASection } from '@/components/sections/cta-section';
import { ApplicationForm } from '@/components/careers/application-form';
import { jobs } from '@/config/site';
import { MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Build the future of cloud with CloudMirai. Explore open roles in cloud architecture, DevOps, SRE, and platform engineering.',
  alternates: { canonical: 'https://cloudmirai.com/careers' },
};

const benefits = [
  { title: 'Remote-First', description: 'Work from anywhere in India, with optional hubs in Bengaluru.' },
  { title: 'Senior Peers', description: 'Every teammate is senior — learn from the best, every day.' },
  { title: 'Learning Budget', description: 'Annual budget for certifications, courses, and conferences.' },
  { title: 'Health & Wellness', description: 'Comprehensive health insurance for you and your family.' },
  { title: 'Meaningful Equity', description: 'Every employee shares in CloudMirai’s success.' },
  { title: 'Real Work-Life Balance', description: 'Sustainable on-call rotations and generous PTO.' },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build the future of cloud with us"
        description="We are a team of senior engineers who care deeply about reliability, security, and craftsmanship. Come build with us."
      />

      {/* Open Roles */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Open Positions</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Current openings
            </h2>
          </div>

          <div className="mx-auto mt-14 max-w-4xl space-y-4">
            {jobs.map((job) => (
              <details
                key={job.id}
                className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{job.title}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" />{job.department}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
                      <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{job.type}</span>
                      <span className="rounded-md bg-muted px-2 py-0.5 text-xs">{job.experience}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-90" />
                </summary>
                <div className="mt-6 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-semibold">What you will do</p>
                    <ul className="mt-3 space-y-2">
                      {job.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">What we look for</p>
                    <ul className="mt-3 space-y-2">
                      {job.requirements.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Life at CloudMirai</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Benefits & culture
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Form */}
      <section id="apply" className="py-20 lg:py-28">
        <div className="container mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Apply Now</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Submit your application
            </h2>
            <p className="mt-4 text-muted-foreground">
              Don’t see the perfect role? Apply anyway — we are always looking for exceptional engineers.
            </p>
          </div>
          <div className="mt-10">
            <ApplicationForm />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
