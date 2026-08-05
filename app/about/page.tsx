import type { Metadata } from 'next';
import { PageHeader } from '@/components/sections/page-header';
import { CTASection } from '@/components/sections/cta-section';
import { leadership, timeline, companyValues } from '@/config/site';
import { Target, Eye, ShieldCheck, Zap, Users, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About CloudMirai',
  description:
    'CloudMirai is a premium cloud engineering, DevOps, AI, and SRE partner. Learn about our vision, mission, values, leadership, and growth journey.',
  alternates: { canonical: 'https://cloudmirai.com/about' },
};

const valueIcons = [ShieldCheck, Zap, Users, Heart];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Engineering the future of cloud, together"
        description="We are a team of senior cloud, DevOps, and SRE engineers on a mission to make enterprise cloud reliable, secure, and cost-efficient."
      />

      {/* Vision & Mission */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-bold">Our Vision</h2>
              <p className="mt-3 text-muted-foreground">
                A world where every enterprise can run on cloud infrastructure that is as reliable
                as it is intelligent — where AI and automation let teams focus on their product,
                not their plumbing.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-bold">Our Mission</h2>
              <p className="mt-3 text-muted-foreground">
                To be the most trusted cloud engineering partner for enterprises — delivering
                migrations, platforms, and operations that measurably improve reliability,
                velocity, and cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Core Values</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              What we stand for
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value, i) => {
              const Icon = valueIcons[i] ?? ShieldCheck;
              return (
                <div key={value.title} className="rounded-xl border border-border bg-card p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Leadership</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              The team behind CloudMirai
            </h2>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((member) => (
              <div key={member.name} className="text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 text-2xl font-bold text-primary">
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="text-sm text-primary">{member.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-border bg-secondary/30 py-20 lg:py-28">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Growth Journey</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Our story so far
            </h2>
          </div>
          <div className="relative mt-14 pl-8">
            <div className="absolute left-3 top-2 h-full w-px bg-border" />
            <div className="space-y-10">
              {timeline.map((event) => (
                <div key={event.year} className="relative">
                  <div className="absolute -left-[1.55rem] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-primary" />
                  <p className="text-sm font-semibold text-primary">{event.year}</p>
                  <h3 className="mt-1 text-lg font-semibold">{event.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{event.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
