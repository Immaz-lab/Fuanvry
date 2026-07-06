import {
  Brain,
  Bot,
  Code2,
  Cloud,
  Database,
  LineChart,
  Boxes,
  ShieldCheck,
  Sparkles,
  Workflow,
  Rocket,
  Layers,
  Search,
  PenTool,
  Cpu,
  type LucideIcon,
} from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Industries', href: '#industries' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
] as const;

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  span?: boolean;
};

export const SERVICES: Service[] = [
  {
    icon: Brain,
    title: 'Generative AI & LLM Apps',
    description:
      'RAG systems, copilots, and agents built on the latest foundation models — grounded in your data and wrapped in production guardrails.',
    points: ['RAG & knowledge assistants', 'Autonomous agents', 'Fine-tuning & evals'],
    span: true,
  },
  {
    icon: Bot,
    title: 'AI Automation',
    description:
      'Put repetitive, high-volume workflows on autopilot with intelligent automation that learns as it runs.',
    points: ['Workflow orchestration', 'Document intelligence'],
  },
  {
    icon: Code2,
    title: 'Custom Software',
    description:
      'End-to-end product engineering — web, mobile, and platform builds crafted for scale.',
    points: ['Web & mobile apps', 'APIs & platforms'],
  },
  {
    icon: LineChart,
    title: 'Data & ML Engineering',
    description:
      'Pipelines, feature stores, and models that turn raw data into a durable competitive edge.',
    points: ['Data platforms', 'MLOps & monitoring'],
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description:
      'Resilient, secure cloud infrastructure with automated delivery so you ship faster with confidence.',
    points: ['AWS · Azure · GCP', 'CI/CD & IaC'],
    span: true,
  },
];

export type Approach = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const APPROACH: Approach[] = [
  {
    icon: Sparkles,
    title: 'AI woven into everything',
    description:
      'We don’t bolt AI on at the end. Every product we build is designed from the first sketch to be intelligent, adaptive, and data-driven.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-grade by default',
    description:
      'Security, observability, and compliance are foundational — SOC 2 aligned practices, private deployments, and full auditability.',
  },
  {
    icon: Workflow,
    title: 'Ship in weeks, not quarters',
    description:
      'Lean, senior squads and a proven delivery playbook get a working prototype in your hands fast, then iterate to production.',
  },
  {
    icon: Boxes,
    title: 'Product mindset, not staffing',
    description:
      'We think in outcomes and metrics. You get partners who own the roadmap with you — not seat-fillers.',
  },
];

export type Industry = {
  icon: LucideIcon;
  name: string;
  blurb: string;
};

export const INDUSTRIES: Industry[] = [
  { icon: LineChart, name: 'Fintech', blurb: 'Risk, fraud & intelligent underwriting' },
  { icon: ShieldCheck, name: 'Healthcare', blurb: 'Clinical automation & secure data' },
  { icon: Boxes, name: 'Retail & E-commerce', blurb: 'Personalization & demand AI' },
  { icon: Cloud, name: 'SaaS & Startups', blurb: 'AI-native products, 0 to 1' },
  { icon: Database, name: 'Logistics', blurb: 'Routing, forecasting & vision' },
  { icon: Cpu, name: 'Manufacturing', blurb: 'Predictive maintenance & quality' },
];

export type Step = {
  no: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

export const PROCESS: Step[] = [
  {
    no: '01',
    icon: Search,
    title: 'Discover',
    description:
      'We map your goals, data, and constraints to find the highest-leverage places AI can create value.',
  },
  {
    no: '02',
    icon: PenTool,
    title: 'Design',
    description:
      'Rapid prototypes and a clear architecture align stakeholders before a line of production code is written.',
  },
  {
    no: '03',
    icon: Layers,
    title: 'Build',
    description:
      'Senior squads engineer in fast, transparent sprints with continuous demos and measurable milestones.',
  },
  {
    no: '04',
    icon: Rocket,
    title: 'Scale',
    description:
      'We harden, monitor, and optimize — then keep improving models and features long after launch.',
  },
];

export type Stat = {
  value: string;
  suffix: string;
  label: string;
};

export const STATS: Stat[] = [
  { value: '120', suffix: '+', label: 'Products shipped' },
  { value: '40', suffix: '%', label: 'Avg. efficiency gained' },
  { value: '15', suffix: '+', label: 'Industries served' },
  { value: '98', suffix: '%', label: 'Client retention' },
];

export const TECH: string[] = [
  'Python',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'PyTorch',
  'TensorFlow',
  'LangChain',
  'OpenAI',
  'Anthropic',
  'Hugging Face',
  'Kubernetes',
  'AWS',
  'Azure',
  'GCP',
  'PostgreSQL',
  'Snowflake',
  'Kafka',
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Funavry shipped an AI assistant in six weeks that our internal team had scoped for six months. It now handles 70% of support tickets end to end.',
    name: 'Sarah Lindqvist',
    role: 'VP of Product',
    company: 'Northwind SaaS',
  },
  {
    quote:
      'The team genuinely understands both the ML and the business. They pushed back where it mattered and delivered a model that beat our accuracy targets.',
    name: 'Daniel Osei',
    role: 'Head of Data',
    company: 'Meridian Fintech',
  },
  {
    quote:
      'Rare to find a partner this senior that still moves fast. Our AI-powered platform launched on time and has been rock solid at scale.',
    name: 'Priya Raman',
    role: 'CTO',
    company: 'Vantage Health',
  },
];

export type CaseStudy = {
  tag: string;
  title: string;
  result: string;
  metric: string;
  metricLabel: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    tag: 'Generative AI',
    title: 'Support copilot for a global SaaS platform',
    result:
      'A RAG-powered assistant grounded in 12 years of docs and tickets, deflecting routine support at scale.',
    metric: '70%',
    metricLabel: 'tickets auto-resolved',
  },
  {
    tag: 'Data & ML',
    title: 'Real-time fraud detection for a fintech',
    result:
      'Streaming ML pipeline scoring millions of transactions with sub-100ms latency and explainable decisions.',
    metric: '3.4x',
    metricLabel: 'faster fraud catch',
  },
  {
    tag: 'Product Engineering',
    title: 'AI-native logistics platform, 0 to 1',
    result:
      'End-to-end build of a demand-forecasting and routing platform now used across 9 markets.',
    metric: '28%',
    metricLabel: 'lower delivery cost',
  },
];
