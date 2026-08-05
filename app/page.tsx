import { Hero } from '@/components/sections/hero';
import { LogoCloud } from '@/components/sections/logo-cloud';
import { ServicesOverview } from '@/components/sections/services-overview';
import { Process } from '@/components/sections/process';
import { WhyCloudMirai } from '@/components/sections/why-cloudmirai';
import { Testimonials } from '@/components/sections/testimonials';
import { TechStackSection } from '@/components/sections/tech-stack';
import { FAQ } from '@/components/sections/faq';
import { CTASection } from '@/components/sections/cta-section';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <ServicesOverview />
      <Process />
      <WhyCloudMirai />
      <Testimonials />
      <TechStackSection />
      <FAQ />
      <CTASection />
    </>
  );
}
