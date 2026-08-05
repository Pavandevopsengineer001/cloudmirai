import type { Metadata } from 'next';
import { PageHeader } from '@/components/sections/page-header';
import { ContactForm } from '@/components/contact/contact-form';
import { siteConfig } from '@/config/nav';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with CloudMirai. Book a free 30-minute architecture review with a senior cloud architect.',
  alternates: { canonical: 'https://cloudmirai.com/contact' },
};

const contactDetails = [
  { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: 'Phone', value: siteConfig.phone },
  { icon: MapPin, label: 'Office', value: siteConfig.address },
  { icon: Clock, label: 'Response Time', value: 'Within one business day' },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something reliable"
        description="Book a free 30-minute architecture review with a senior CloudMirai architect. Tell us about your goals — we'll tell you how we'd approach them."
      />

      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold">Send us a message</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Fields marked with * are required.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold">Company details</h2>
              <div className="mt-8 space-y-6">
                {contactDetails.map((d) => {
                  const Icon = d.icon;
                  return (
                    <div key={d.label} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {d.label}
                        </p>
                        {d.href ? (
                          <a href={d.href} className="mt-0.5 block text-sm font-medium hover:text-primary">
                            {d.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm font-medium">{d.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Map placeholder */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-secondary/30">
                <div className="flex h-56 items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                  <div className="text-center">
                    <MapPin className="mx-auto h-8 w-8 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">Bengaluru, India</p>
                    <p className="text-xs text-muted-foreground/70">Map integration placeholder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
