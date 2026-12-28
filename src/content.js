export const profile = {
  name: 'Giri Kondisetty',
  first: 'Giri',
  last: 'Kondisetty',
  role: 'Security engineer · AI systems',
  summary:
    'I build security software and AI systems: agents, connectors and the model gateway behind them.',
  email: 'gkondisetty@gmail.com',
  github: 'https://github.com/giri-kondisetty',
  linkedin: 'https://www.linkedin.com/in/giri-kondisetty/',
  resume: null,
};

const CAREER_START = new Date(2019, 5, 1);
const yearsSince = (date) => Math.floor((Date.now() - date.getTime()) / (365.25 * 24 * 3600 * 1000));

export const merged = [
  {
    repo: 'CrowdStrike/falconpy',
    text: 'Path parameters refuse dot segments.',
    fixes: [{ n: 1535, title: 'Refuse dot-segment values for path parameters' }],
  },
  {
    repo: 'CrowdStrike/falcon-mcp',
    text: 'A non-ASCII API key is answered with a 401.',
    fixes: [{ n: 602, title: 'Return 401 for a non-ASCII API key' }],
  },
  {
    repo: 'CrowdStrike/langchain-aidr',
    text: 'The document stays out of the error message.',
    fixes: [{ n: 13, title: "Keep the document out of the transformer's error message" }],
  },
  {
    repo: 'google-labs-code/design.md',
    text: 'The CSS export rejects token names that are not CSS identifiers.',
    fixes: [{ n: 203, title: 'Reject css-vars token names that are not CSS identifiers' }],
  },
  {
    repo: 'nutanix/libvfio-user',
    text: 'Bounds and length checks on PCI capability access and device feature requests.',
    fixes: [
      { n: 933, title: 'Stop a capability access at the end of the capability' },
      { n: 934, title: 'Check the length of device feature requests' },
    ],
  },
  {
    repo: 'JustVugg/colibri',
    text: 'DNS rebinding, cross-site requests, attribute escaping and worker authentication.',
    fixes: [
      { n: 2952, title: "Keep the gateway's DNS-rebinding guard in force behind the UI proxy" },
      { n: 2953, title: 'Let the coordinator require a shared secret to register or heartbeat a worker' },
      { n: 2954, title: "Escape quotes in the chat page's esc(), so text cannot leave an HTML attribute" },
      { n: 3013, title: 'Answer the page-only routes to a caller on this machine, not to any Host header' },
      { n: 3014, title: 'Do not run a POST that a page on another site sent' },
    ],
  },
];

export const mergedCount = merged.reduce((sum, project) => sum + project.fixes.length, 0);

export const about = {
  paragraphs: [
    'I am a security software engineer. I have built security products since 2019, from endpoint detection to cloud security and, now, AI assistants, and I hold an MS in Computer Science from Boston University.',
    'Outside work I build my own product, end to end: connectors to the platforms it queries, an AI agent, and a gateway that every model call goes through. I also find and fix security bugs in open-source projects.',
    'I am originally from Andhra Pradesh, India. I like software that is simple to check and honest about what it could not see.',
  ],
  stats: [
    { value: yearsSince(CAREER_START), suffix: '+', label: 'Years building security software' },
    { text: 'MS', label: 'Computer Science, Boston University' },
    { value: mergedCount, label: 'Security fixes merged in open-source projects' },
  ],
};

export const product = {
  id: 'jarvis',
  kind: 'The product',
  title: 'Jarvis',
  text: 'Existing AI agents did not fit, so I built my own. It plans an investigation, queries the connected platforms, and stores every result so each claim in its report links back to the data behind it.',
  site: 'https://giri-kondisetty.github.io/jarvis/',
  film: 'jarvis',
  filmLabel: 'Jarvis answering why a cloud bill went up 18% in a week: a summary whose figures link to the data, beside a chart of cost by day.',
  caption: 'Recorded from the product. The company and its figures are invented.',
};

export const parts = [
  {
    id: 'connectors',
    kind: 'What it can query',
    title: 'MCP connectors',
    text: 'More than 50 connectors that let an AI agent query cloud, data, identity, security and business platforms the same way.',
    logos: [
      { file: 'aws', name: 'AWS' },
      { file: 'google-cloud-platform', name: 'Google Cloud' },
      { file: 'microsoft', name: 'Microsoft Azure' },
      { file: 'snowflake', name: 'Snowflake' },
      { file: 'github', name: 'GitHub' },
      { file: 'okta', name: 'Okta' },
      { file: 'datadog', name: 'Datadog' },
      { file: 'splunk', name: 'Splunk' },
      { file: 'crowdstrike', name: 'CrowdStrike' },
      { file: 'kubernetes', name: 'Kubernetes' },
      { file: 'slack', name: 'Slack' },
      { file: 'servicenow', name: 'ServiceNow' },
    ],
  },
  {
    id: 'gateway',
    kind: 'Where model calls go',
    title: 'Gateway Inference',
    text: 'A multi-tenant API gateway with OpenAI and Anthropic compatible endpoints, streaming and tool calling. API keys, limits, usage and billing are kept per organisation.',
    site: 'https://giri-kondisetty.github.io/gateway/',
    picture: 'gateway',
    pictureLabel: 'The gateway called with curl through its Anthropic endpoint, with tabs for DeepSeek, Google, Mistral, OpenAI and xAI.',
  },
  {
    id: 'sandbox',
    kind: 'Where findings are proved',
    title: 'Sandbox Runner',
    text: 'Reproduces a security finding in a throwaway container pinned to a commit, with no network and no credentials.',
    proof: [
      { name: 'Commit', value: 'pinned' },
      { name: 'Network', value: 'off' },
      { name: 'Credentials', value: 'none' },
      { name: 'Finding', value: 'reproduced' },
    ],
  },
];

export const experience = [
  {
    company: 'Uptycs',
    role: 'Senior Software Engineer',
    period: 'Jan 2024 – Present',
    points: [
      'Build Go services for an AI security assistant: investigations, report generation and audit logging, across several LLM providers and customer-supplied models.',
      'Integrate security, cloud and data platforms through MCP connectors and a proxy layer, and expose the assistant to AI clients over MCP.',
      'Ship it for both cloud and self-hosted deployments, with single sign-on, role-based access control, hardened containers and release automation.',
      'Earlier in the role, built AWS, GCP, Azure and IBM Cloud security integrations as Terraform.',
    ],
  },
  {
    company: 'Boston University',
    role: 'Graduate research, MS Computer Science',
    period: 'Jan 2023 – Jan 2024',
    points: [
      'Completed an MS in Computer Science focused on cloud security and platform engineering.',
      'Built tooling for vulnerability detection across infrastructure as code, SBOMs and containers, and a GitHub analytics platform for contributor behaviour and code churn.',
    ],
  },
  {
    company: 'Uptycs',
    role: 'Software Engineer',
    period: 'Jan 2020 – Jan 2023',
    points: [
      'Built XDR platform features that combine endpoint telemetry with cloud context and attack paths.',
      'Wrote detection logic and findings pipelines for Linux, macOS and Windows on the osquery-based Uptycs Agent.',
    ],
  },
  {
    company: 'Uptycs',
    role: 'Software Intern',
    period: 'Jun 2019 – Jan 2020',
    points: [
      'Built data-ingestion pipelines and alert-validation tools for XDR detection-rule development.',
      'Wrote scripts and test automation to check detection quality across platforms.',
    ],
  },
];

export const education = [
  {
    school: 'Boston University',
    degree: 'MS, Computer Science',
    period: '2023 – 2024',
  },
  {
    school: 'RGM College of Engineering and Technology',
    degree: 'BE, Electronics and Communication',
    period: '2015 – 2019',
  },
];

export const certifications = [
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
  { title: 'Google Cloud Digital Leader', issuer: 'Google Cloud' },
  { title: 'Azure Fundamentals (AZ‑900)', issuer: 'Microsoft' },
  { title: 'Foundations of Cybersecurity', issuer: 'Google' },
  { title: 'Network Security', issuer: 'Cisco' },
];

export const openSource = {
  steps: [
    { title: 'Read', text: 'I read the code the way an attacker would, starting where it trusts input: local servers, file and archive handling, anything that writes logs.' },
    { title: 'Reproduce', text: 'I prove each bug on a running copy, then run the same test against the fix to show it no longer works.' },
    { title: 'Report', text: 'Sensitive findings go to the maintainers privately. Everything else goes as a fix they can merge.' },
  ],
};

export const skills = [
  { group: 'Languages', items: ['Go', 'Python', 'JavaScript', 'SQL', 'Shell'] },
  { group: 'AI and agents', items: ['MCP', 'LLM APIs (Anthropic, OpenAI, Bedrock, Foundry)', 'Tool calling', 'Embeddings and pgvector', 'Langfuse'] },
  { group: 'Backend and data', items: ['FastAPI', 'Postgres', 'Redis', 'ClickHouse', 'DuckDB', 'SQLite', 'Presto'] },
  { group: 'Frontend', items: ['React', 'Vite', 'MUI', 'ECharts', 'Mermaid', 'Accessibility'] },
  { group: 'Cloud and delivery', items: ['AWS', 'GCP', 'Azure', 'Terraform', 'Ansible', 'Docker', 'Jenkins', 'GitHub Actions'] },
  { group: 'Security and identity', items: ['Keycloak (SSO)', 'Vault', 'Sandboxing', 'SSRF defence', 'MITRE ATT&CK', 'Detection engineering'] },
  { group: 'Platforms I integrate', items: ['Splunk', 'CrowdStrike', 'Databricks', 'Elasticsearch', 'Neo4j', 'MongoDB', 'ServiceNow'] },
];
export const chapters = [
  { id: 'intro', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'opensource', label: 'Open source', header: false, under: 'projects' },
  { id: 'background', label: 'Background' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const screens = [
  { id: 'intro', group: 'intro', kind: 'hero' },
  { id: 'about', group: 'about', kind: 'about' },
  { id: 'experience', group: 'experience', kind: 'experience' },
  { id: 'projects', group: 'projects', kind: 'projects' },
  { id: 'parts', group: 'projects', kind: 'parts' },
  { id: 'opensource', group: 'opensource', kind: 'opensource' },
  { id: 'background', group: 'background', kind: 'background' },
  { id: 'skills', group: 'skills', kind: 'skills' },
  { id: 'contact', group: 'contact', kind: 'contact' },
];
