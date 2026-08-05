import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = 'https://cloudmirai.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'CloudMirai — Engineering the Future of Cloud, AI & Platform Reliability',
    template: '%s | CloudMirai',
  },
  description:
    'CloudMirai is a premium cloud engineering, DevOps, AI, SRE, and staffing partner for enterprises. We migrate, modernize, and operate mission-critical infrastructure on Azure, AWS, and Google Cloud.',
  keywords: [
    'cloud engineering',
    'DevOps consulting',
    'SRE services',
    'platform engineering',
    'Kubernetes',
    'Terraform',
    'Azure migration',
    'AWS migration',
    'AI infrastructure',
    'LLMOps',
    'cloud cost optimization',
    'managed services',
  ],
  authors: [{ name: 'CloudMirai Technologies Pvt. Ltd.' }],
  creator: 'CloudMirai Technologies Pvt. Ltd.',
  publisher: 'CloudMirai Technologies Pvt. Ltd.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'CloudMirai',
    title: 'CloudMirai — Engineering the Future of Cloud, AI & Platform Reliability',
    description:
      'Premium cloud engineering, DevOps, AI, SRE, and staffing partner for enterprises.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CloudMirai — Engineering the Future of Cloud, AI & Platform Reliability',
    description:
      'Premium cloud engineering, DevOps, AI, SRE, and staffing partner for enterprises.',
    creator: '@cloudmirai',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: { themeColor: { media: string; color: string }[]; width: string; initialScale: number } = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  width: 'device-width',
  initialScale: 1,
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CloudMirai Technologies Pvt. Ltd.',
  alternateName: 'CloudMirai',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    'Premium cloud engineering, DevOps, AI, SRE, and staffing partner for enterprises.',
  sameAs: ['https://www.linkedin.com/company/cloudmirai'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'hello@cloudmirai.com',
    availableLanguage: ['English'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster richColors position="top-right" />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
