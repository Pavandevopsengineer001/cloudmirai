import {
  Cloud,
  Server,
  ShieldCheck,
  Brain,
  Gauge,
  LifeBuoy,
  Boxes,
  Workflow,
  LineChart,
  Container,
  GitBranch,
  Activity,
  Cpu,
  Lock,
  DollarSign,
  Headset,
  type LucideIcon,
} from 'lucide-react';

export type ServiceCategory = {
  id: string;
  title: string;
  icon: LucideIcon;
  blurb: string;
  description: string;
  technologies: string[];
  features: string[];
};

export const services: ServiceCategory[] = [
  {
    id: 'cloud-migration',
    title: 'Cloud Migration',
    icon: Cloud,
    blurb: 'Lift, shift, and re-architect with zero-downtime migrations to Azure, AWS, and GCP.',
    description:
      'Assessment-driven migrations that reduce risk and total cost of ownership. We move workloads without disrupting the business.',
    technologies: ['Azure', 'AWS', 'Google Cloud', 'Azure Migrate', 'AWS Migration Hub'],
    features: [
      '6R migration strategy (Rehost, Replatform, Repurchase, Refactor, Retain, Retire)',
      'Landing zone design with governance guardrails',
      'Zero-downtime cutover with automated rollback',
      'Post-migration cost & performance optimization',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps Engineering',
    icon: Workflow,
    blurb: 'CI/CD pipelines, GitOps, and infrastructure as code that ship faster and safer.',
    description:
      'We build the delivery muscle — automated pipelines, IaC, and GitOps workflows that let teams ship multiple times a day.',
    technologies: ['Kubernetes', 'Docker', 'Terraform', 'OpenTofu', 'GitHub Actions', 'Azure DevOps', 'GitLab CI', 'Jenkins'],
    features: [
      'Infrastructure as Code with Terraform / OpenTofu modules',
      'GitOps delivery with ArgoCD or Flux',
      'Pipeline security with SAST, DAST & supply-chain scanning',
      'Environment promotion & release orchestration',
    ],
  },
  {
    id: 'platform-engineering',
    title: 'Platform Engineering',
    icon: Boxes,
    blurb: 'Internal developer platforms that turn provisioning into a self-service experience.',
    description:
      'Golden paths, paved roads, and self-service portals that reduce cognitive load and let product teams move fast.',
    technologies: ['Backstage', 'Crossplane', 'ArgoCD', 'Kubernetes', 'OpenTelemetry'],
    features: [
      'Self-service developer portals (Backstage)',
      'Reusable infrastructure modules & service templates',
      'Policy-as-code with OPA / Kyverno',
      'Multi-tenant platform with cost & quota controls',
    ],
  },
  {
    id: 'sre',
    title: 'Site Reliability Engineering',
    icon: Gauge,
    blurb: 'SLOs, error budgets, and observability that keep mission-critical systems reliable.',
    description:
      'We embed SRE practices — error budgets, toil reduction, and incident management — to engineer reliability into your platform.',
    technologies: ['Prometheus', 'Grafana', 'Splunk', 'Elastic', 'OpenTelemetry', 'PagerDuty'],
    features: [
      'SLO/SLI design and error-budget governance',
      'Full-stack observability (metrics, logs, traces)',
      'Incident response runbooks & postmortems',
      'Toil automation and capacity planning',
    ],
  },
  {
    id: 'modernization',
    title: 'Application Modernization',
    icon: Container,
    blurb: 'Decompose monoliths into cloud-native, containerized, event-driven services.',
    description:
      'From monolith to microservices — we refactor, containerize, and re-platform applications for elasticity and velocity.',
    technologies: ['Kubernetes', 'Docker', 'Dapr', 'Kafka', 'gRPC', 'Service Mesh'],
    features: [
      'Strangler-fig monolith decomposition',
      'Containerization & orchestration readiness',
      'API-first integration and event-driven design',
      'Legacy mainframe & .NET modernization',
    ],
  },
  {
    id: 'ai-infrastructure',
    title: 'AI Infrastructure & LLMOps',
    icon: Brain,
    blurb: 'Production AI platforms — model serving, vector stores, and LLMOps pipelines.',
    description:
      'We build the infrastructure that takes models from notebook to production — reproducible, observable, and cost-aware.',
    technologies: ['Kubeflow', 'Ray', 'vLLM', 'LangChain', 'Pinecone', 'MLflow', 'KServe'],
    features: [
      'GPU cluster provisioning & autoscaling',
      'Model serving, A/B routing & canary rollouts',
      'RAG pipelines with vector databases',
      'MLOps / LLMOps with experiment tracking & drift detection',
    ],
  },
  {
    id: 'security',
    title: 'Platform Security',
    icon: Lock,
    blurb: 'Zero-trust, compliance, and DevSecOps baked into every layer of the platform.',
    description:
      'Security as code — from identity and network controls to supply-chain integrity and continuous compliance.',
    technologies: ['OPA', 'Falco', 'Vault', 'Trivy', 'Azure Defender', 'AWS GuardDuty'],
    features: [
      'Zero-trust network & identity architecture',
      'Cloud posture management (CSPM) & drift detection',
      'Supply-chain security (SBOM, signing, admission control)',
      'Compliance automation for SOC 2, ISO 27001, PCI, HIPAA',
    ],
  },
  {
    id: 'cost-optimization',
    title: 'Cloud Cost Optimization',
    icon: DollarSign,
    blurb: 'FinOps practices that cut cloud spend 20–40% without sacrificing performance.',
    description:
      'Visibility, accountability, and automation — we embed FinOps to continuously right-size and reduce waste.',
    technologies: ['Azure Cost Mgmt', 'AWS Cost Explorer', 'GCP Billing', 'OpenCost', 'Kubecost'],
    features: [
      'Multi-cloud cost visibility & chargeback',
      'Right-sizing & savings plan / RI management',
      'Idle resource reaping & autoscaling tuning',
      'FinOps culture adoption & unit-economics dashboards',
    ],
  },
  {
    id: 'managed-services',
    title: 'Managed Services & 24×7 Support',
    icon: LifeBuoy,
    blurb: 'Operate, monitor, and support your platform around the clock with a dedicated NOC.',
    description:
      'We run your platform so you can run your business — 24×7 monitoring, incident response, and continuous improvement.',
    technologies: ['PagerDuty', 'Opsgenie', 'Grafana OnCall', 'ServiceNow', 'Zendesk'],
    features: [
      '24×7×365 monitoring & incident response',
      'Tiered support with defined SLAs & escalation',
      'Proactive capacity & patch management',
      'Quarterly platform health & roadmap reviews',
    ],
  },
];

export type Industry = {
  id: string;
  title: string;
  icon: LucideIcon;
  blurb: string;
  challenges: string[];
  solutions: string[];
};

export const industries: Industry[] = [
  {
    id: 'banking',
    title: 'Banking & Financial Services',
    icon: DollarSign,
    blurb: 'Regulated, resilient cloud platforms for core banking, payments, and risk analytics.',
    challenges: ['Strict regulatory compliance', 'Zero tolerance for downtime', 'Legacy core systems'],
    solutions: ['SOC 2 / PCI-DSS compliant landing zones', 'Active-active multi-region resilience', 'Mainframe-to-cloud modernization'],
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Life Sciences',
    icon: Activity,
    blurb: 'HIPAA-ready infrastructure for EHR, telehealth, and clinical analytics workloads.',
    challenges: ['HIPAA & patient data privacy', 'Interoperability (FHIR)', 'Variable compute for genomics'],
    solutions: ['HIPAA-aligned cloud architecture', 'FHIR API gateways & integration', 'Burstable GPU for research workloads'],
  },
  {
    id: 'retail',
    title: 'Retail & E-Commerce',
    icon: LineChart,
    blurb: 'Elastic platforms engineered for peak events like Black Friday and flash sales.',
    challenges: ['Unpredictable traffic spikes', 'Omnichannel consistency', 'Cart abandonment from latency'],
    solutions: ['Autoscaling event-ready architecture', 'Edge caching & CDN strategy', 'Sub-100ms checkout optimization'],
  },
  {
    id: 'telecom',
    title: 'Telecommunications',
    icon: Server,
    blurb: 'Cloud-native OSS/BSS and 5G edge platforms for modern telecom operators.',
    challenges: ['Massive-scale data pipelines', 'Network function virtualization', '5G edge compute'],
    solutions: ['Cloud-native OSS/BSS modernization', 'Edge & multi-access compute (MEC)', 'Real-time telemetry at scale'],
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Industrial',
    icon: Cpu,
    blurb: 'IoT and Industry 4.0 platforms connecting the factory floor to the cloud.',
    challenges: ['OT/IT convergence', 'Edge-to-cloud data pipelines', 'Predictive maintenance at scale'],
    solutions: ['Industrial IoT platform design', 'Edge compute & data ingestion', 'ML-driven predictive maintenance'],
  },
  {
    id: 'insurance',
    title: 'Insurance',
    icon: ShieldCheck,
    blurb: 'Cloud platforms for claims processing, underwriting, and actuarial modeling.',
    challenges: ['Legacy policy admin systems', 'Regulatory reporting', 'Fraud detection'],
    solutions: ['Claims modernization on cloud', 'Automated regulatory reporting', 'AI-assisted fraud analytics'],
  },
  {
    id: 'government',
    title: 'Government & Public Sector',
    icon: Lock,
    blurb: 'Sovereign, compliant cloud platforms built for public-sector data sovereignty.',
    challenges: ['Data sovereignty & sovereignty', 'FedRAMP / compliance mandates', 'Legacy modernization'],
    solutions: ['Sovereign cloud architecture', 'Compliance-automated guardrails', 'Secure citizen-service platforms'],
  },
  {
    id: 'startups',
    title: 'Startups & Scale-ups',
    icon: GitBranch,
    blurb: 'Cloud-native foundations that scale with you from seed to Series C and beyond.',
    challenges: ['Speed to market', 'Lean cloud spend', 'Hiring senior talent'],
    solutions: ['Day-one platform accelerators', 'Burn-efficient architecture', 'Embedded senior engineers'],
  },
  {
    id: 'saas',
    title: 'SaaS Companies',
    icon: Boxes,
    blurb: 'Multi-tenant SaaS platforms with usage-based billing and tenant isolation.',
    challenges: ['Multi-tenant isolation', 'Usage-based metering', 'Tenant onboarding velocity'],
    solutions: ['SaaS multi-tenant architecture', 'Metering & billing integration', 'Self-service tenant provisioning'],
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 120, suffix: '+', label: 'Enterprise Cloud Migrations' },
  { value: 99, suffix: '.99%', label: 'Average Uptime Delivered' },
  { value: 40, suffix: '%', label: 'Average Cloud Cost Reduction' },
  { value: 24, suffix: '/7', label: 'Global Operations Coverage' },
];

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'CloudMirai migrated our core banking platform to Azure with zero downtime. Their SRE practices took us from monthly outages to 99.99% availability within two quarters.',
    author: 'Rajesh Menon',
    role: 'Chief Technology Officer',
    company: 'Meridian Financial',
  },
  {
    quote:
      'The platform engineering team built a Backstage portal that cut our service onboarding from three weeks to two days. Developer velocity has never been higher.',
    author: 'Sarah Whitfield',
    role: 'VP of Engineering',
    company: 'Northwind Retail',
  },
  {
    quote:
      'Their FinOps engagement reduced our AWS spend by 38% in the first quarter alone — without touching performance. The ROI was immediate.',
    author: 'David Okafor',
    role: 'Head of Cloud Infrastructure',
    company: 'Atlas Telecom',
  },
  {
    quote:
      'We engaged CloudMirai to stand up our LLMOps platform. They delivered a production-grade serving stack with canary rollouts and cost controls in eight weeks.',
    author: 'Dr. Anika Sharma',
    role: 'Director of AI Platform',
    company: 'Helix Health',
  },
  {
    quote:
      'The 24×7 NOC has been transformative. Incidents that used to wake the whole team are now resolved before we even hear about them.',
    author: 'Marcus Lindqvist',
    role: 'SRE Lead',
    company: 'Polaris Logistics',
  },
  {
    quote:
      'From landing zone to CI/CD to observability, CloudMirai built our entire cloud foundation. They feel like an extension of our own team.',
    author: 'Priya Nair',
    role: 'Chief Information Officer',
    company: 'Vantage Insurance',
  },
];

export type Partner = { name: string };

export const partners: Partner[] = [
  { name: 'Microsoft Azure' },
  { name: 'Amazon Web Services' },
  { name: 'Google Cloud' },
  { name: 'HashiCorp' },
  { name: 'CNCF' },
  { name: 'Red Hat' },
  { name: 'Datadog' },
  { name: 'Grafana Labs' },
];

export type TechItem = { name: string; category: string };

export const techStack: TechItem[] = [
  { name: 'Azure', category: 'Cloud' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Google Cloud', category: 'Cloud' },
  { name: 'Kubernetes', category: 'Orchestration' },
  { name: 'Docker', category: 'Containers' },
  { name: 'Terraform', category: 'IaC' },
  { name: 'OpenTofu', category: 'IaC' },
  { name: 'GitHub Actions', category: 'CI/CD' },
  { name: 'Azure DevOps', category: 'CI/CD' },
  { name: 'GitLab CI', category: 'CI/CD' },
  { name: 'Jenkins', category: 'CI/CD' },
  { name: 'ArgoCD', category: 'GitOps' },
  { name: 'Prometheus', category: 'Observability' },
  { name: 'Grafana', category: 'Observability' },
  { name: 'Splunk', category: 'Observability' },
  { name: 'Elastic', category: 'Observability' },
  { name: 'OpenTelemetry', category: 'Observability' },
  { name: 'Backstage', category: 'Platform' },
  { name: 'Kubeflow', category: 'AI/ML' },
  { name: 'Ray', category: 'AI/ML' },
  { name: 'vLLM', category: 'AI/ML' },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover & Assess',
    description:
      'We map your current state, identify risks, and define measurable success criteria through architecture reviews and cloud readiness assessments.',
  },
  {
    step: '02',
    title: 'Design & Architect',
    description:
      'We design target architectures, landing zones, and platform foundations with security, cost, and reliability engineered in from day one.',
  },
  {
    step: '03',
    title: 'Build & Migrate',
    description:
      'Infrastructure as code, automated pipelines, and zero-downtime migrations — validated in staging before any production cutover.',
  },
  {
    step: '04',
    title: 'Operate & Optimize',
    description:
      '24×7 operations, continuous improvement, and FinOps practices that keep your platform reliable, secure, and cost-efficient over time.',
  },
];

export type ValueProp = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const valueProps: ValueProp[] = [
  {
    title: 'Senior-Only Engineers',
    description:
      'Every engagement is staffed with experienced cloud, DevOps, and SRE engineers — no juniors learning on your dime.',
    icon: Cpu,
  },
  {
    title: 'Outcome-Based Engagements',
    description:
      'We tie our success to yours with measurable SLOs, cost-reduction targets, and delivery milestones.',
    icon: Gauge,
  },
  {
    title: 'Cloud-Agnostic Expertise',
    description:
      'Deep, certified expertise across Azure, AWS, and GCP — we recommend what fits, not what we sell.',
    icon: Cloud,
  },
  {
    title: 'Security by Default',
    description:
      'Zero-trust, compliance automation, and DevSecOps baked into every layer of every platform we build.',
    icon: ShieldCheck,
  },
  {
    title: 'Global Delivery Model',
    description:
      'Follow-the-sun delivery with teams across continents for true 24×7 coverage and faster time-to-value.',
    icon: Server,
  },
  {
    title: 'Transparent Reporting',
    description:
      'Real-time dashboards, weekly reviews, and quarterly business reviews keep you always in the loop.',
    icon: LineChart,
  },
];

export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobs: Job[] = [
  {
    id: 'senior-cloud-architect',
    title: 'Senior Cloud Architect',
    department: 'Cloud Engineering',
    location: 'Remote (India) / Bengaluru',
    type: 'Full-time',
    experience: '8+ years',
    description:
      'Lead end-to-end cloud architecture for enterprise migrations across Azure, AWS, and GCP.',
    responsibilities: [
      'Own target architecture and landing zone design for enterprise clients',
      'Lead migration waves and cutover planning with zero downtime',
      'Mentor engineering teams on cloud-native best practices',
      'Engage with client CTOs and architects on roadmap and strategy',
    ],
    requirements: [
      '8+ years in infrastructure / cloud architecture roles',
      'Deep expertise in at least two of Azure, AWS, GCP',
      'Terraform / OpenTofu and Kubernetes at scale',
      'Excellent written and verbal communication',
    ],
  },
  {
    id: 'senior-devops-engineer',
    title: 'Senior DevOps Engineer',
    department: 'DevOps',
    location: 'Remote (India)',
    type: 'Full-time',
    experience: '5+ years',
    description:
      'Build CI/CD pipelines, GitOps workflows, and infrastructure as code for high-velocity teams.',
    responsibilities: [
      'Design and implement CI/CD pipelines with GitHub Actions / Azure DevOps',
      'Build reusable Terraform / OpenTofu modules',
      'Implement GitOps delivery with ArgoCD / Flux',
      'Embed pipeline security (SAST, DAST, supply-chain scanning)',
    ],
    requirements: [
      '5+ years in DevOps / platform engineering',
      'Strong Kubernetes, Docker, and IaC experience',
      'Experience with at least one GitOps tool',
      'Scripting in Bash, Python, or Go',
    ],
  },
  {
    id: 'sre-engineer',
    title: 'Site Reliability Engineer',
    department: 'SRE',
    location: 'Bengaluru / Remote',
    type: 'Full-time',
    experience: '5+ years',
    description:
      'Engineer reliability into mission-critical platforms with SLOs, observability, and toil reduction.',
    responsibilities: [
      'Define and govern SLOs / SLIs and error budgets',
      'Build full-stack observability with Prometheus, Grafana, and OpenTelemetry',
      'Drive incident response and blameless postmortems',
      'Automate toil and improve capacity planning',
    ],
    requirements: [
      '5+ years in SRE, DevOps, or production engineering',
      'Prometheus / Grafana / OpenTelemetry expertise',
      'Strong programming in Go or Python',
      'Incident response experience at scale',
    ],
  },
  {
    id: 'platform-engineer',
    title: 'Platform Engineer',
    department: 'Platform Engineering',
    location: 'Remote (India)',
    type: 'Full-time',
    experience: '4+ years',
    description:
      'Build internal developer platforms and golden paths that reduce cognitive load for product teams.',
    responsibilities: [
      'Develop and maintain Backstage developer portals',
      'Build self-service infrastructure with Crossplane and Terraform',
      'Create reusable service templates and golden paths',
      'Implement policy-as-code with OPA / Kyverno',
    ],
    requirements: [
      '4+ years in platform / DevOps engineering',
      'Kubernetes controller or operator experience a plus',
      'Backstage, Crossplane, or similar platform tooling',
      'TypeScript / Go proficiency',
    ],
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'finops-starters-guide',
    title: 'A Starter Guide to FinOps: Cutting Cloud Spend Without Cutting Corners',
    excerpt:
      'Cloud bills grow quietly. Here is a practical FinOps framework to bring visibility, accountability, and real savings to your cloud spend.',
    category: 'FinOps',
    author: 'CloudMirai Team',
    date: '2025-11-12',
    readingTime: '8 min read',
    content: `Cloud spend has a habit of creeping upward in the dark. A team spins up a few large instances for a load test and forgets them. A managed service gets enabled and quietly bills by the hour. Before long, the monthly bill is 40% higher than anyone expected.

FinOps — the practice of bringing financial accountability to variable cloud spend — is how mature organizations stop the bleed. The goal is not to cut services. It is to spend deliberately.

## 1. Visibility before action

You cannot optimize what you cannot see. The first step is always a single, trustworthy view of cost by team, environment, and workload. Tagging hygiene is unglamorous but essential — without consistent tags, chargeback is impossible and accountability stays vague.

## 2. Right-size relentlessly

Most workloads are over-provisioned. A service running at 12% CPU on an 8-core instance is burning money. Right-sizing — matching instance families and sizes to real utilization — is the single highest-ROI FinOps activity. Pair it with autoscaling so you scale down during quiet hours, not just up during peaks.

## 3. Commitment discounts, used carefully

Reserved Instances, Savings Plans, and Committed Use Discounts can cut 30–60% off on-demand pricing. But they only pay off when matched to stable baselines. We recommend committing to your predictable baseline and leaving headroom on on-demand for variable workloads.

## 4. Make cost a engineering concern

FinOps fails when it lives only in finance. The most effective programs give engineers real-time cost visibility in their dashboards — right next to latency and error rate. When cost is a first-class metric, teams optimize it themselves.

## 5. Automate the cleanup

Idle resources, unattached disks, forgotten snapshots — these are pure waste. Automate detection and reaping so the platform stays lean without manual hunting. A weekly "unused resource" report is a good start; automated reaping with approval workflows is the mature state.

Cloud cost optimization is not a one-time project. It is a continuous practice — and when embedded well, it typically returns 20–40% in the first year alone.`,
  },
  {
    slug: 'kubernetes-platform-engineering',
    title: 'From Clusters to Platforms: The Real Work of Kubernetes Platform Engineering',
    excerpt:
      'Running Kubernetes is easy. Building a platform that developers actually want to use is hard. Here is what separates a cluster from a platform.',
    category: 'Platform Engineering',
    author: 'CloudMirai Team',
    date: '2025-10-28',
    readingTime: '10 min read',
    content: `Anyone can provision a Kubernetes cluster. The hard part is building a platform that product teams choose to use — one that reduces cognitive load instead of adding it.

## The cluster is not the platform

A cluster gives you containers and networking. A platform gives developers a paved road: a way to go from idea to production without thinking about ingress controllers, certificate renewal, or namespace quotas.

## Golden paths over golden cages

A good platform offers opinionated defaults — a service template with CI/CD, observability, and security wired in — but never blocks teams that need to step off the path. The goal is to make the easy thing the right thing, not to force compliance through gates.

## Self-service is the whole point

If every environment request goes through a ticket queue, you do not have a platform — you have a cluster with a helpdesk. Real platforms let developers provision, deploy, and observe their services themselves, within guardrails defined as code.

## Observability is non-negotiable

A platform without observability is a black box. Metrics, logs, and traces must be on by default for every service, with dashboards and alerts generated from templates. This is what makes a platform trustworthy.

## The platform team is a product team

Treat developers as customers. Maintain a backlog, run user research, publish a roadmap. The platform succeeds when developers voluntarily adopt it — not when they are mandated to.

Building a platform is a long game. But when it works, it compounds — every new service ships faster, every incident is easier to debug, and every engineer spends their time on product, not plumbing.`,
  },
  {
    slug: 'llmops-production',
    title: 'LLMOps in Production: Serving, Scaling, and Saving on Large Language Models',
    excerpt:
      'Taking an LLM from demo to production is a different sport. Here is the infrastructure and operational playbook that makes it reliable and affordable.',
    category: 'AI Infrastructure',
    author: 'CloudMirai Team',
    date: '2025-10-10',
    readingTime: '9 min read',
    content: `A model that works in a notebook is not a product. Serving large language models in production — reliably, at scale, and without bankrupting the team — is an infrastructure problem as much as an ML one.

## Serving matters as much as the model

Naive serving (one request at a time on a GPU) wastes the most expensive resource in your stack. Continuous batching, speculative decoding, and optimized runtimes like vLLM dramatically increase throughput. The same hardware can serve 5–10x more requests with the right serving layer.

## Autoscaling GPUs is not like autoscaling CPUs

GPUs are scarce, expensive, and slow to provision. Effective LLM platforms use request queues and concurrency targets rather than simple CPU-based autoscaling. You scale to keep latency under an SLO, not to chase utilization.

## Cost control is the unsung hero

Token costs add up fast. Production LLM systems need caching (semantic and exact), model routing (small models for easy queries, large models for hard ones), and per-tenant usage metering. Without these, the unit economics do not work.

## Observability for LLMs is different

Latency and error rate are not enough. You need to track token usage, prompt and response quality, drift, and safety. A good LLMOps stack instruments the whole request lifecycle — from prompt template to model response to downstream tool calls.

## Roll out like software, not like research

Canary deployments, A/B routing, shadow traffic, and automated rollbacks are just as essential for models as for services. Version your prompts, your models, and your configurations — and treat each release as something that might need to be undone.

LLMOps is still early, but the teams that treat it as an engineering discipline — not a research one — are the ones shipping reliable AI products today.`,
  },
];

export type FAQItem = { question: string; answer: string };

export const faqs: FAQItem[] = [
  {
    question: 'Which cloud providers do you support?',
    answer:
      'We are cloud-agnostic with deep, certified expertise across Microsoft Azure, Amazon Web Services, and Google Cloud Platform. We recommend the provider that best fits your workloads, not the one we happen to sell.',
  },
  {
    question: 'Do you offer fixed-price engagements or time-and-materials?',
    answer:
      'Both. For well-scoped migrations and platform builds we offer fixed-price milestones. For ongoing operations and embedded engineering we work on a time-and-materials or dedicated-team basis. Most engagements start with a fixed-price assessment.',
  },
  {
    question: 'How quickly can you start an engagement?',
    answer:
      'For assessment and advisory engagements we typically start within one to two weeks. For dedicated engineering teams, onboarding usually takes two to three weeks depending on the required skill mix.',
  },
  {
    question: 'Can you work with our existing team?',
    answer:
      'Absolutely. We frequently embed alongside in-house engineering, SRE, and platform teams — augmenting capacity, transferring knowledge, and gradually handing over ownership as your team matures.',
  },
  {
    question: 'Do you sign NDAs and comply with data security requirements?',
    answer:
      'Yes. We routinely sign NDAs and operate under SOC 2-aligned controls. We can comply with industry-specific requirements including HIPAA, PCI-DSS, and ISO 27001.',
  },
  {
    question: 'What does 24×7 managed services include?',
    answer:
      'Continuous monitoring, incident detection and response, patch and capacity management, on-call escalation, and quarterly platform health reviews — all backed by defined SLAs and a dedicated NOC.',
  },
];

export type StaffingRole = {
  title: string;
  icon: LucideIcon;
  description: string;
  skills: string[];
};

export const staffingRoles: StaffingRole[] = [
  {
    title: 'Dedicated DevOps Engineers',
    icon: Workflow,
    description: 'Embedded engineers who own your CI/CD, IaC, and delivery pipelines end-to-end.',
    skills: ['CI/CD', 'Terraform', 'Kubernetes', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Cloud Architects',
    icon: Cloud,
    description: 'Solution architects who design landing zones, migration waves, and target architectures.',
    skills: ['Azure', 'AWS', 'GCP', 'Landing Zones', 'Migration'],
  },
  {
    title: 'SRE Engineers',
    icon: Gauge,
    description: 'Reliability engineers who define SLOs, build observability, and run incident response.',
    skills: ['Prometheus', 'Grafana', 'SLOs', 'Incident Response', 'Go'],
  },
  {
    title: 'Platform Engineers',
    icon: Boxes,
    description: 'Engineers who build internal developer platforms, golden paths, and self-service portals.',
    skills: ['Backstage', 'Crossplane', 'Kubernetes', 'OPA', 'TypeScript'],
  },
];

export type StaffingModel = {
  title: string;
  description: string;
  features: string[];
};

export const staffingModels: StaffingModel[] = [
  {
    title: 'Contract Staffing',
    description: 'Flexible, experienced engineers for specific initiatives or to cover capacity gaps.',
    features: ['Flexible 3–12 month engagements', 'Senior, pre-vetted engineers', 'Scale up or down quickly', 'Immediate start available'],
  },
  {
    title: 'Permanent Hiring',
    description: 'Full-time cloud, DevOps, and SRE talent placed directly onto your team.',
    features: ['End-to-end recruitment', 'Technical screening included', '6-month replacement guarantee', 'No placement fee until hire'],
  },
  {
    title: 'Project-Based Teams',
    description: 'Cross-functional teams delivered as a unit for time-bound cloud programs.',
    features: ['Architect + engineers + SRE', 'Fixed scope & milestones', 'CloudMirai manages delivery', 'Knowledge transfer included'],
  },
];

export type LeadershipMember = {
  name: string;
  role: string;
  bio: string;
};

export const leadership: LeadershipMember[] = [
  {
    name: 'Arjun Rao',
    role: 'Founder & Chief Executive Officer',
    bio: 'Two decades building cloud and platform teams at scale. Previously led platform engineering at a global SaaS provider serving millions of users.',
  },
  {
    name: 'Meera Krishnan',
    role: 'Chief Technology Officer',
    bio: 'Cloud architect turned technology leader. Has overseen 100+ enterprise migrations across Azure, AWS, and GCP over her career.',
  },
  {
    name: 'Vikram Desai',
    role: 'VP, Site Reliability Engineering',
    bio: 'SRE practitioner who has run 24×7 operations for fintech and telecom platforms with five-nines availability targets.',
  },
  {
    name: 'Sara Ahmed',
    role: 'VP, Platform Engineering',
    bio: 'Platform engineering leader focused on developer experience and internal developer platforms for high-velocity organizations.',
  },
];

export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
};

export const timeline: TimelineEvent[] = [
  {
    year: '2021',
    title: 'Founded',
    description: 'CloudMirai is founded with a mission to make enterprise cloud reliable, secure, and cost-efficient.',
  },
  {
    year: '2022',
    title: 'First Enterprise Migrations',
    description: 'Delivered our first wave of zero-downtime migrations for banking and retail clients.',
  },
  {
    year: '2023',
    title: '24×7 NOC Launched',
    description: 'Opened our global operations center providing round-the-clock monitoring and incident response.',
  },
  {
    year: '2024',
    title: 'AI Infrastructure Practice',
    description: 'Launched our LLMOps and AI infrastructure practice as enterprises moved models to production.',
  },
  {
    year: '2025',
    title: 'Platform Engineering Suite',
    description: 'Released our platform engineering accelerators — Backstage templates, IaC modules, and golden paths.',
  },
];

export const companyValues = [
  {
    title: 'Reliability First',
    description: 'We engineer for the 3am page. Every system we build is designed to fail gracefully and recover automatically.',
  },
  {
    title: 'Engineering Excellence',
    description: 'We write infrastructure as code, automate toil, and treat operations as a software problem.',
  },
  {
    title: 'Customer Obsession',
    description: 'We measure our success by your outcomes — uptime, velocity, and cost — not by hours billed.',
  },
  {
    title: 'Security by Default',
    description: 'Zero-trust and compliance are not add-ons. They are the foundation of everything we ship.',
  },
];
