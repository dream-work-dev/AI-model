export const profile = {
  name: "Ryan Ahmed",
  firstName: "Ryan",
  lastName: "Ahmed",
  title: "Senior Software Engineer",
  email: "ryanahmed23849@gmail.com",
  location: "Sligo, Ireland",
  github: "https://github.com/ryanahmed23849",
  linkedin: "https://www.linkedin.com/in/ryan-ahmed",
  summary: `Senior backend engineer with 10+ years of experience building payment platforms, banking infrastructure, compliance systems, and distributed financial services. Specialized in Python, FastAPI, Kafka, PostgreSQL, AWS, Kubernetes, and Terraform, with strong experience across payment lifecycle processing, reconciliation, payouts, operational resilience, observability, and regulated data workflows. Builds reliable systems that improve transaction visibility, investigation speed, and platform stability for merchant and customer-facing financial products.`,
  education: {
    degree: "Bachelor of Science in Computer Science",
    school: "University of Southampton",
    period: "2010 – 2014",
    location: "United Kingdom",
  },
};

export type ExpertiseCategory = {
  id: string;
  label: string;
  icon: string;
  skills: { name: string; logo?: string }[];
};

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: "backend",
    label: "Backend & APIs",
    icon: "backend",
    skills: [
      { name: "Python", logo: "python" },
      { name: "FastAPI", logo: "fastapi" },
      { name: "Django", logo: "django" },
      { name: "Flask", logo: "flask" },
      { name: "Node.js", logo: "nodejs" },
      { name: "REST APIs" },
      { name: "gRPC" },
      { name: "OpenAPI" },
      { name: "Microservices" },
      { name: "OAuth2" },
      { name: "JWT" },
      { name: "API Gateway" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Infra",
    icon: "devops",
    skills: [
      { name: "AWS", logo: "aws" },
      { name: "ECS" },
      { name: "EKS", logo: "kubernetes" },
      { name: "EC2" },
      { name: "Lambda" },
      { name: "S3" },
      { name: "IAM" },
      { name: "Kubernetes", logo: "kubernetes" },
      { name: "Docker", logo: "docker" },
      { name: "Terraform" },
      { name: "GitHub Actions", logo: "githubactions" },
      { name: "Jenkins" },
    ],
  },
  {
    id: "databases",
    label: "Data & Messaging",
    icon: "engineer",
    skills: [
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "Redis", logo: "redis" },
      { name: "DynamoDB" },
      { name: "Elasticsearch" },
      { name: "MySQL", logo: "mysql" },
      { name: "Kafka" },
      { name: "RabbitMQ", logo: "rabbitmq" },
      { name: "AWS SQS" },
      { name: "Event Streaming" },
      { name: "Data Modeling" },
      { name: "Query Optimization" },
    ],
  },
  {
    id: "payments",
    label: "Payments & Finance",
    icon: "frontend",
    skills: [
      { name: "Payment Processing" },
      { name: "Authorization" },
      { name: "Settlement" },
      { name: "Reconciliation" },
      { name: "Payouts" },
      { name: "Embedded Finance" },
      { name: "ACH / SEPA" },
      { name: "Fraud & Risk" },
      { name: "KYC / AML" },
      { name: "Audit Logging" },
      { name: "PCI-DSS" },
      { name: "Idempotency" },
    ],
  },
  {
    id: "observability",
    label: "DevOps & Observability",
    icon: "devops",
    skills: [
      { name: "OpenTelemetry", logo: "opentelemetry" },
      { name: "Datadog" },
      { name: "Prometheus", logo: "prometheus" },
      { name: "Grafana", logo: "grafana" },
      { name: "Distributed Tracing" },
      { name: "CI/CD" },
      { name: "Blue-Green Deploy" },
      { name: "Canary Releases" },
      { name: "Incident Response" },
      { name: "Root Cause Analysis" },
      { name: "ML Workflows" },
    ],
  },
];

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "pagos",
    company: "Pagos",
    role: "Senior Software Engineer",
    period: "03/2024 – Present",
    location: "US (Remote)",
    description:
      "Peacock payment analytics, Canary monitoring, and the shared data platform behind merchant payment intelligence.",
    achievements: [
      "Expanded processor-data connectors and ingestion APIs that brought historical and streaming payment records into Pagos's shared analytics platform.",
      "Mapped provider-specific authorization, capture, refund, dispute, and settlement fields into a consistent transaction model used across Peacock and Canary.",
      "Implemented Python and FastAPI endpoints behind Peacock dashboards for approval rates, decline analysis, chargebacks, refunds, and payment-lifecycle reporting.",
      "Engineered Kafka workflows for high-volume transaction events, preserving ordering and payment state as records moved from ingestion into analytics services.",
      "Developed Canary trigger evaluation services for approval-rate, transaction-count, and payment-pattern changes across merchant-defined data segments.",
      "Built AI-assisted investigation flows that combined transaction history, decline signals, and operational context to propose likely causes for human review.",
      "Optimized PostgreSQL schemas, indexes, and query patterns for high-volume transaction analytics, reducing reporting query latency by 30%.",
      "Instrumented ingestion, API, and trigger-processing paths with OpenTelemetry, Datadog, and centralized logs to trace records across service boundaries.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Kafka",
      "PostgreSQL",
      "AWS",
      "Terraform",
      "Kubernetes",
      "Redis",
      "OpenTelemetry",
      "Datadog",
      "Docker",
    ],
  },
  {
    id: "stripe",
    company: "Stripe",
    role: "Software Engineer",
    period: "07/2022 – 02/2024",
    location: "Ireland (Remote)",
    description:
      "Global payment processing across transaction lifecycle, balances, payouts, reconciliation, and merchant operations.",
    achievements: [
      "Implemented payment-state handling for authorization, capture, cancellation, refund, and failure paths, including asynchronous transitions.",
      "Developed merchant-facing APIs and internal operations views that exposed transaction attempts, decline details, and refund state.",
      "Built services that tracked funds from successful charges into pending and available balances and onward to scheduled or manual payouts.",
      "Delivered reconciliation workflows linking charges, refunds, fees, adjustments, and payout records for finance teams.",
      "Published payment and payout changes through Kafka, keeping downstream financial and operational systems synchronized.",
      "Applied idempotency keys, event deduplication, retry controls, and out-of-order event handling to protect money movement.",
      "Worked with security and compliance partners on PCI-DSS-aligned data handling, audit trails, and least-privilege access.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Kafka",
      "PostgreSQL",
      "AWS",
      "Terraform",
      "Kubernetes",
      "Docker",
      "Redis",
      "Datadog",
    ],
  },
  {
    id: "fenergo",
    company: "Fenergo",
    role: "Senior Backend Engineer",
    period: "04/2020 – 06/2022",
    location: "Ireland (Hybrid)",
    description:
      "Client Lifecycle Management for institutional onboarding, KYC/AML controls, ongoing reviews, and offboarding.",
    achievements: [
      "Implemented backend services for Fenergo Client Lifecycle Management journeys from onboarding through approval and product enablement.",
      "Modelled KYC and AML case data, beneficial-ownership relationships, risk classifications, and reviewer decisions with complete audit trails.",
      "Encoded workflow steps for due-diligence collection, exception handling, compliance review, and approval across risk-based onboarding paths.",
      "Delivered REST integrations with CRM, core-banking, document, identity, and screening systems.",
      "Built asynchronous processing for long-running checks and external callbacks when providers responded late or returned partial results.",
      "Refactored Python services and PostgreSQL access patterns around large client records, adding automated tests for workflow changes.",
    ],
    technologies: [
      "Python",
      "Django",
      "Flask",
      "PostgreSQL",
      "AWS",
      "Docker",
      "Kubernetes",
      "Elasticsearch",
      "REST APIs",
      "CI/CD",
    ],
  },
  {
    id: "northmill",
    company: "Northmill Bank",
    role: "Backend Engineer",
    period: "09/2018 – 03/2020",
    location: "Ireland",
    description:
      "Consumer-credit and digital-banking services supporting Northmill's lending, Rebilla card, and emerging savings portfolio.",
    achievements: [
      "Developed backend services for consumer-credit applications, customer onboarding, loan-account creation, and servicing.",
      "Integrated application flows with identity, affordability, and external credit-data checks for controlled lending.",
      "Created APIs for customers to view credit status, balances, repayment schedules, and account events in digital channels.",
      "Used RabbitMQ to separate application decisions, account updates, repayment events, and customer notifications from synchronous API requests.",
      "Built operational tools for manual application review, repayment exceptions, and early arrears handling.",
      "Reworked PostgreSQL queries and indexes for customer, credit, and repayment records, reducing contention in servicing workflows.",
    ],
    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "AWS",
      "RabbitMQ",
      "Redis",
      "Docker",
      "REST APIs",
      "Linux",
    ],
  },
  {
    id: "aib",
    company: "AIB (Allied Irish Banks)",
    role: "Software Engineer",
    period: "06/2014 – 08/2018",
    location: "Ireland",
    description:
      "Retail and business digital-banking channels, account servicing, and domestic and SEPA payment flows.",
    achievements: [
      "Developed backend APIs for digital-banking journeys covering account balances, transaction history, beneficiary management, and pay-and-transfer actions.",
      "Implemented validation and status handling for internal transfers and SEPA payment instructions.",
      "Published account and payment events through RabbitMQ so downstream posting, notification, and operational systems could process changes asynchronously.",
      "Designed PostgreSQL schemas and SQL routines for transaction, audit, and reconciliation data used by support and operations teams.",
      "Strengthened Jenkins delivery pipelines, automated regression coverage, code review, and release checks for customer-facing banking changes.",
    ],
    technologies: [
      "Python",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "SQL",
      "RabbitMQ",
      "Jenkins",
      "Linux",
    ],
  },
];

export const sectionBackgrounds = [
  { id: "section-home", background: "url(/images/backgroundd.jpg) center center/cover no-repeat" },
  { id: "section-about", background: "url(/images/backgrounde.jpg) center center/cover no-repeat" },
  { id: "section-expertise", background: "url(/images/backgroundf.jpg) center center/cover no-repeat" },
  { id: "section-experience", background: "url(/images/backgroundf.jpg) center center/cover no-repeat" },
  { id: "section-contact", background: "url(/images/background.jpg) center center/cover no-repeat" },
];
