export const COMPANY_NAME = 'Astita.ai';
export const COMPANY_TAGLINE = 'The simplest and fastest way to build agentic AI applications';
export const COMPANY_LOGO = 'https://media.licdn.com/dms/image/v2/D560BAQFTCiOSD64-qQ/company-logo_200_200/company-logo_200_200/0/1707867955109/astit_ai_logo?e=1766620800&v=beta&t=gVusnf2Wx3bB-gv0z83ZyD9MDNU0TTW0IpEN1ukl8Is';

export const CONTACT_EMAIL = 'contact@astita.ai';
export const SALES_EMAIL = 'sales@astita.ai';
export const SUPPORT_EMAIL = 'support@astita.ai';

export const SOCIAL_LINKS = {
  twitter: '#',
  linkedin: '#',
  github: '#',
};

export const NAV_LINKS = [
  {
    name: 'Product',
    items: [
      { name: 'Agent Studio', path: '/agent-studio' },
      { name: 'Multi-Agent AI', path: '/multi-agent' },
      { name: 'Workflows', path: '/workflows' },
      { name: 'Data Integration', path: '/data-integration' },
      { name: 'Monitoring', path: '/monitoring' },
    ],
  },
  { name: 'About', path: '/about' },
  { name: 'Clients', path: '/clients' },
  { name: 'Solutions', path: '#' },
  { name: 'Pricing', path: '#' },
  { name: 'Resources', path: '#' },
];

export const FEATURES = [
  {
    title: 'Agent Studio',
    description: 'Experiment, build, deploy, and monitor agentic AI applications effortlessly using an intuitive interface tailored for technology and product teams.',
    link: '/agent-studio',
  },
  {
    title: 'Conversational AI & Multi-Agent Systems',
    description: 'Develop conversational AI, co-pilots, and multi-agent systems with built-in guardrails, real-time streaming, and citations for trust and reliability.',
    link: '/multi-agent',
  },
  {
    title: 'Workflow Orchestration',
    description: 'Automate workflows and processes with intelligent decision-making, leveraging AI chaining for multi-step operations.',
    link: '/workflows',
  },
  {
    title: 'Enterprise Data Integration',
    description: 'Ground AI in your enterprise data for enhanced accuracy, trustworthiness, and relevance using 300+ pre-built connectors.',
    link: '/data-integration',
  },
  {
    title: 'Flexible Deployment',
    description: 'Seamlessly integrate AI applications into enterprise systems with options for cloud, private cloud, or on-premise deployments.',
    link: '#',
  },
  {
    title: 'Full Observability',
    description: 'Monitor performance with granular tracing, evaluation metrics, and robust debugging tools for ongoing optimization.',
    link: '/monitoring',
  },
];

export const SECURITY_FEATURES = [
  'SOC 2 Type II Certified',
  'GDPR Compliant',
  'Enterprise SSO',
  'Role-Based Access Control',
  'Data Encryption at Rest & Transit',
  'Audit Logs & Compliance Reports',
];

export const INTEGRATIONS = [
  'Salesforce',
  'Slack',
  'Microsoft',
  'Google',
  'AWS',
  'Snowflake',
  'MongoDB',
  'PostgreSQL',
  'Stripe',
  'Zendesk',
  'HubSpot',
  'Jira',
];

export const KEY_METRICS = [
  { number: '300+', label: 'Integrations' },
  { number: '99.9%', label: 'Uptime SLA' },
  { number: '<5min', label: 'Deploy Time' },
  { number: '50+', label: 'Enterprise Clients' },
];

export const FADE_IN_UP = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const FADE_IN = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const SCALE_IN = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};
