import type { Metadata } from 'next';
import { PageHeader } from '@/components/sections/page-header';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms governing your use of the CloudMirai website.',
  alternates: { canonical: 'https://cloudmirai.com/terms' },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of Service" />
      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="prose-styles space-y-6 text-muted-foreground">
            <p className="text-sm">Last updated: {new Date().getFullYear()}</p>
            <p>
              By accessing this website, you agree to these terms. This site is provided by
              CloudMirai Technologies Pvt. Ltd. for informational purposes. All content is
              protected by applicable intellectual property laws.
            </p>
            <h2 className="text-xl font-bold text-foreground">Use of the site</h2>
            <p>
              You may use this site for lawful purposes only. You agree not to misuse, disrupt, or
              attempt to gain unauthorized access to any part of the site or its systems.
            </p>
            <h2 className="text-xl font-bold text-foreground">No warranty</h2>
            <p>
              This site is provided &ldquo;as is&rdquo; without warranties of any kind. CloudMirai
              does not guarantee the accuracy or completeness of any content.
            </p>
            <h2 className="text-xl font-bold text-foreground">Contact</h2>
            <p>For questions about these terms, contact hello@cloudmirai.com.</p>
          </div>
        </div>
      </section>
    </>
  );
}
