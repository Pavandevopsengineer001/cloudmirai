'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Cloud,
  ShieldCheck,
  Cpu,
  Workflow,
  Activity,
} from 'lucide-react';

import { Card } from '@/components/ui/card';
import { services } from '@/config/site';

export function ServicesOverview() {
  return (
    <section className="relative overflow-hidden py-28 lg:py-36">

      {/* ===================================================== */}
      {/* Background */}
      {/* ===================================================== */}

      <div className="absolute inset-0 -z-20">

        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />

        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(to right,#64748b 1px,transparent 1px),
              linear-gradient(to bottom,#64748b 1px,transparent 1px)
            `,
            backgroundSize: '70px 70px',
          }}
        />

        {/* Glow */}

        <div className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[150px]" />

        <div className="absolute left-1/2 top-40 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[130px]" />

      </div>

      <div className="container relative mx-auto max-w-7xl px-6">

        {/* ===================================================== */}
        {/* Header */}
        {/* ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .6,
          }}
          className="mx-auto max-w-4xl text-center"
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 text-sm font-semibold text-primary backdrop-blur-xl">

            <Sparkles className="h-4 w-4" />

            Enterprise Solutions

          </div>

          <h2 className="mt-8 text-balance text-5xl font-bold tracking-tight lg:text-6xl">

            Cloud Engineering
            <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">

              Built For Modern Enterprises

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-muted-foreground">

            CloudMirai delivers enterprise cloud engineering,
            Kubernetes platforms,
            AI infrastructure,
            DevOps automation,
            platform engineering,
            cloud security,
            and managed services that accelerate digital transformation.

          </p>

        </motion.div>

        {/* ===================================================== */}
        {/* Enterprise Metrics */}
        {/* ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: .2,
          }}
          className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >

          {[
            {
              icon: Cloud,
              value: '150+',
              label: 'Projects',
            },
            {
              icon: ShieldCheck,
              value: '99.99%',
              label: 'Availability',
            },
            {
              icon: Cpu,
              value: '18+',
              label: 'Cloud Technologies',
            },
            {
              icon: Activity,
              value: '24×7',
              label: 'Enterprise Support',
            },
          ].map((item) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.label}
                whileHover={{
                  y: -6,
                }}
                className="rounded-3xl border border-border bg-background/70 p-7 shadow-xl backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-2xl"
              >

                <div className="flex items-center justify-between">

                  <div className="rounded-2xl bg-primary/10 p-3">

                    <Icon className="h-7 w-7 text-primary" />

                  </div>

                </div>

                <div className="mt-8 text-4xl font-bold">

                  {item.value}

                </div>

                <div className="mt-2 text-sm text-muted-foreground">

                  {item.label}

                </div>

              </motion.div>

            );

          })}

        </motion.div>

        {/* ===================================================== */}
        {/* Services */}
        {/* ===================================================== */}

        <div className="mt-24 grid gap-8 lg:grid-cols-3">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <motion.div
                key={service.id}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * .08,
                }}
              >

                <Link
                  href={`/services#${service.id}`}
                  className="group block h-full"
                >

                  <Card className="relative flex h-full flex-col overflow-hidden rounded-[32px] border border-border bg-background/70 p-8 shadow-xl backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_30px_70px_rgba(0,0,0,0.15)]">

                    {/* Glow */}

                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-[90px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Enterprise Badge */}

                    <div className="inline-flex w-fit items-center rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600 dark:text-green-400">

                      Enterprise Ready

                    </div>

                    {/* Icon */}

                    <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 transition-all duration-300 group-hover:bg-primary">

                      <Icon className="h-8 w-8 text-primary transition-all group-hover:text-white" />

                    </div>

                    {/* Title */}

                    <h3 className="mt-8 text-2xl font-bold">

                      {service.title}

                    </h3>

                    {/* Description */}

                    <p className="mt-5 leading-8 text-muted-foreground">

                      {service.description}

                    </p>
                                        {/* ===================================================== */}
                    {/* Features */}
                    {/* ===================================================== */}

                    <div className="mt-8 space-y-4">

                      {service.features.slice(0, 4).map((feature) => (

                        <motion.div
                          key={feature}
                          whileHover={{
                            x: 4,
                          }}
                          className="flex items-start gap-4 rounded-2xl border border-transparent p-2 transition-all duration-300 hover:border-primary/20 hover:bg-primary/5"
                        >

                          <div className="mt-1 rounded-full bg-green-500/10 p-1">

                            <CheckCircle2 className="h-4 w-4 text-green-500" />

                          </div>

                          <span className="text-sm leading-7 text-muted-foreground">

                            {feature}

                          </span>

                        </motion.div>

                      ))}

                    </div>

                    {/* ===================================================== */}
                    {/* Technologies */}
                    {/* ===================================================== */}

                    <div className="mt-8">

                      <div className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">

                        Technologies

                      </div>

                      <div className="flex flex-wrap gap-2">

                        {service.technologies
                          .slice(0, 6)
                          .map((tech) => (

                            <motion.span
                              key={tech}
                              whileHover={{
                                scale: 1.05,
                              }}
                              className="rounded-full border border-border bg-background/80 px-3 py-2 text-xs font-medium shadow-sm backdrop-blur-xl transition-all hover:border-primary/40 hover:bg-primary/5"
                            >

                              {tech}

                            </motion.span>

                          ))}

                      </div>

                    </div>

                    {/* ===================================================== */}
                    {/* Enterprise Footer */}
                    {/* ===================================================== */}

                    <div className="mt-10 border-t border-border pt-6">

                      <div className="flex items-center justify-between">

                        <div className="flex items-center gap-3">

                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10">

                            <Workflow className="h-5 w-5 text-cyan-500" />

                          </div>

                          <div>

                            <div className="text-sm font-semibold">

                              Enterprise Solution

                            </div>

                            <div className="text-xs text-muted-foreground">

                              Production Ready

                            </div>

                          </div>

                        </div>

                        <div className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-600 dark:text-green-400">

                          Available

                        </div>

                      </div>

                    </div>

                    {/* ===================================================== */}
                    {/* CTA */}
                    {/* ===================================================== */}

                    <motion.div
                      whileHover={{
                        x: 5,
                      }}
                      className="mt-8"
                    >

                      <div className="inline-flex items-center gap-3 text-base font-semibold text-primary">

                        Explore Solution

                        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />

                      </div>

                    </motion.div>

                  </Card>

                </Link>

              </motion.div>

            );

          })}

        </div>
                {/* ===================================================== */}
        {/* Enterprise CTA */}
        {/* ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .7,
          }}
          className="relative mt-28 overflow-hidden rounded-[40px] border border-border bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-10 shadow-[0_40px_100px_rgba(0,0,0,0.35)] lg:p-16"
        >

          {/* Background */}

          <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-[150px]" />

          <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[150px]" />

          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `
              linear-gradient(to right,#ffffff 1px,transparent 1px),
              linear-gradient(to bottom,#ffffff 1px,transparent 1px)
            `,
              backgroundSize: '70px 70px',
            }}
          />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[60%,40%]">

            {/* Left */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">

                <Sparkles className="h-4 w-4" />

                Enterprise Cloud Transformation

              </div>

              <h2 className="mt-8 text-4xl font-bold tracking-tight text-white lg:text-5xl">

                Ready to Build Your
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">

                  Next Generation Platform?

                </span>

              </h2>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">

                From cloud migration and Kubernetes modernization
                to AI infrastructure, DevOps automation, platform
                engineering, and managed cloud operations —
                CloudMirai helps enterprises accelerate innovation
                with confidence.

              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-base font-semibold text-white shadow-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-cyan-500/30"
                >

                  Schedule Consultation

                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />

                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition hover:bg-white/10"
                >

                  View All Services

                </Link>

              </div>

            </div>

            {/* Right */}

            <div className="grid gap-5">

              {[
                {
                  title: 'Cloud Strategy',
                  description: 'Architecture, Landing Zones, Governance',
                },
                {
                  title: 'Platform Engineering',
                  description: 'Kubernetes, OpenShift & GitOps',
                },
                {
                  title: 'AI Infrastructure',
                  description: 'GPU Clusters, LLMOps & MLOps',
                },
                {
                  title: 'Managed Operations',
                  description: '24×7 Monitoring & Enterprise Support',
                },
              ].map((item) => (

                <motion.div
                  key={item.title}
                  whileHover={{
                    x: 5,
                  }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/20"
                >

                  <h3 className="text-lg font-semibold text-white">

                    {item.title}

                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-300">

                    {item.description}

                  </p>

                </motion.div>

              ))}

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}