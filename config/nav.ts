export const navConfig = {
  main: [
    {
      title: 'About',
      href: '/about',
      description: 'Our story, mission, values, and leadership team.',
    },
    {
      title: 'Services',
      href: '/services',
      mega: [
        {
          title: 'Cloud & DevOps',
          links: [
            { title: 'Cloud Migration', href: '/services#cloud-migration', description: 'Azure, AWS & GCP migrations with zero downtime' },
            { title: 'DevOps Engineering', href: '/services#devops', description: 'CI/CD, GitOps, and infrastructure as code' },
            { title: 'Platform Engineering', href: '/services#platform-engineering', description: 'Internal developer platforms & self-service' },
            { title: 'Application Modernization', href: '/services#modernization', description: 'Monolith to cloud-native microservices' },
          ],
        },
        {
          title: 'Reliability & AI',
          links: [
            { title: 'SRE', href: '/services#sre', description: 'SLOs, observability & incident response' },
            { title: 'AI Infrastructure & LLMOps', href: '/services#ai-infrastructure', description: 'Production AI platforms & model serving' },
            { title: 'Platform Security', href: '/services#security', description: 'Zero-trust, compliance & DevSecOps' },
            { title: 'Cloud Cost Optimization', href: '/services#cost-optimization', description: 'FinOps to cut spend 20–40%' },
          ],
        },
        {
          title: 'Managed Services',
          links: [
            { title: 'Managed Services & 24×7 Support', href: '/services#managed-services', description: 'Round-the-clock monitoring & operations' },
          ],
        },
      ],
    },
    {
      title: 'Industries',
      href: '/industries',
      description: 'Cloud engineering tailored to your industry.',
    },
    {
      title: 'Staffing',
      href: '/staffing',
      description: 'Senior cloud, DevOps, and SRE talent on demand.',
    },
    {
      title: 'Careers',
      href: '/careers',
      description: 'Build the future of cloud with us.',
    },
    {
      title: 'Blog',
      href: '/blog',
      description: 'Insights on cloud, DevOps, and AI infrastructure.',
    },
  ],
  cta: { title: 'Contact', href: '/contact' },
};

export const siteConfig = {
  name: 'CloudMirai',
  legalName: 'CloudMirai Technologies Pvt. Ltd.',
  tagline: 'Engineering the Future of Cloud, AI & Platform Reliability',
  email: 'hello@cloudmirai.com',
  phone: '+91 80 0000 0000',
  address: 'CloudMirai Technologies Pvt. Ltd., Whitefield, Bengaluru, Karnataka 560066, India',
  url: 'https://cloudmirai.com',
  social: {
    linkedin: 'https://www.linkedin.com/company/cloudmirai',
    twitter: 'https://twitter.com/cloudmirai',
    github: 'https://github.com/cloudmirai',
  },
};
