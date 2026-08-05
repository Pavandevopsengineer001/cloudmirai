import type { Metadata } from 'next';
import { PageHeader } from '@/components/sections/page-header';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How CloudMirai collects, uses, and protects your data.',
  alternates: { canonical: 'https://cloudmirai.com/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="prose-styles space-y-6 text-muted-foreground">
            <p className="text-sm">Last updated: {new Date().getFullYear()}</p>
            <p>
              CloudMirai Technologies Pvt. Ltd. (&ldquo;CloudMirai&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;) respects your privacy. This policy describes how we collect, use,
              and protect information you provide through this website.
            </p>
            <h2 className="text-xl font-bold text-foreground">Information we collect</h2>
            <p>
              We collect information you voluntarily provide through our contact and application
              forms, including your name, email address, company, and message content.
            </p>
            <h2 className="text-xl font-bold text-foreground">How we use it</h2>
            <p>
              We use the information you provide to respond to your inquiry, evaluate job
              applications, and provide our services. We do not sell your personal information to
              third parties.
            </p>
            <h2 className="text-xl font-bold text-foreground">Data retention</h2>
            <p>
              We retain personal information only as long as necessary to fulfill the purposes for
              which it was collected, or as required by applicable law.
            </p>
            <h2 className="text-xl font-bold text-foreground">Contact</h2>
            <p>
              For privacy-related questions, contact us at hello@cloudmirai.com.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
