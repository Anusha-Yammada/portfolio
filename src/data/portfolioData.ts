export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  highlights: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  iconName: string;
  skills: { name: string; tag?: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  architecture: string[];
  techStack: string[];
  metrics: string[];
  category: 'work' | 'demo';
  featured: boolean;
  url?: string;
}

export const PERSONAL_INFO = {
  name: "Anusha Yammada",
  title: "Senior Full Stack AI Engineer",
  subtitle: "Python and TypeScript services, RAG pipelines and agent workflows on Azure",
  location: "United States",
  email: "anushayammadav@gmail.com",
  github: "https://github.com/Anusha-Yammada",
  summary: "I build AI features end to end: FastAPI and Node.js services, retrieval pipelines, and the React interfaces people use. Since April 2023 I have worked on healthcare and data platforms, including Seismic and Data Coffee.",
  education: {
    degree: "Master of Science",
    institution: "Kennesaw State University",
    year: "2022"
  },
  stats: [
    { label: "Languages", value: "Python / TypeScript" },
    { label: "Cloud", value: "Azure / AWS / GCP" },
    { label: "Current focus", value: "RAG and agents" },
    { label: "Current industry", value: "Healthcare" }
  ]
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "leapgen",
    role: "Full Stack AI Engineer",
    company: "LeapGen",
    location: "Ashburn, VA",
    period: "Apr 2023 - Present",
    isCurrent: true,
    highlights: [
      "Work on Seismic, a healthcare platform that turns appointments, consultation recordings and transcripts into structured post-visit notes and reports.",
      "Built FastAPI and Node.js services that connect Azure OpenAI, AI Search, Cosmos DB, Redis and event-driven messaging.",
      "Built retrieval pipelines with document chunking, embeddings, metadata filtering and vector search.",
      "Developed agent workflows that retrieve context, validate it and call internal APIs.",
      "Worked on Data Coffee, a workspace for data pipelines and for comparing OpenAI, Anthropic and Google models.",
      "Applied role-based access, managed identities, Key Vault and data retention policies, and monitored services with Application Insights."
    ],
    technologies: ["Python", "FastAPI", "TypeScript", "Node.js", "React", "Azure OpenAI", "Azure AI Search", "Cosmos DB", "Databricks", "Docker"]
  },
  {
    id: "carbon3d-us",
    role: "Senior Python Full Stack Engineer",
    company: "Carbon 3D",
    location: "Redwood City, CA",
    period: "Aug 2022 - Apr 2023",
    highlights: [
      "Built Python and FastAPI services for predictive analytics, process optimization and automation.",
      "Built React and TypeScript interfaces for monitoring models and operations.",
      "Connected pipelines across PostgreSQL, Redis, Spark, BigQuery, Dataflow and cloud storage.",
      "Added model validation, drift detection and production monitoring.",
      "Delivered to AWS and GCP with Docker, Kubernetes, Terraform and GitHub Actions."
    ],
    technologies: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Spark", "BigQuery", "Kubernetes", "Terraform"]
  },
  {
    id: "carbon3d-india",
    role: "Python Full Stack Engineer",
    company: "Carbon 3D",
    location: "India",
    period: "Jun 2019 - Nov 2021",
    highlights: [
      "Built data preparation, machine-learning and NLP workflows with Pandas, NumPy and Scikit-learn.",
      "Developed Django and FastAPI services that exposed predictions to business applications.",
      "Built asynchronous workflows on Kafka and RabbitMQ."
    ],
    technologies: ["Python", "Django", "FastAPI", "Scikit-learn", "Pandas", "Kafka", "RabbitMQ", "SQL"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "AI and Retrieval",
    description: "Models, agents and search",
    iconName: "Brain",
    skills: [
      { name: "Azure OpenAI, OpenAI, Anthropic", tag: "Models" },
      { name: "LangGraph, LangChain", tag: "Agents" },
      { name: "RAG, embeddings, vector search", tag: "Retrieval" },
      { name: "Tool calling, structured outputs", tag: "Agents" },
      { name: "LLM evaluation and monitoring", tag: "Quality" }
    ]
  },
  {
    category: "Backend and Frontend",
    description: "Services, APIs and interfaces",
    iconName: "Terminal",
    skills: [
      { name: "Python, FastAPI, Django, Flask", tag: "Backend" },
      { name: "TypeScript, Node.js, Express", tag: "Backend" },
      { name: "React, Next.js", tag: "Frontend" },
      { name: "REST APIs, asyncio", tag: "APIs" }
    ]
  },
  {
    category: "Cloud and DevOps",
    description: "Deployment and operations",
    iconName: "Server",
    skills: [
      { name: "App Service, Functions, Service Bus, Event Grid", tag: "Azure" },
      { name: "Lambda, S3, ECS, EKS", tag: "AWS" },
      { name: "BigQuery, Dataflow", tag: "GCP" },
      { name: "Docker, Kubernetes, Terraform", tag: "Infrastructure" },
      { name: "GitHub Actions, Azure Pipelines", tag: "CI/CD" }
    ]
  },
  {
    category: "Data and Messaging",
    description: "Pipelines, databases and queues",
    iconName: "Database",
    skills: [
      { name: "Databricks, Spark, PySpark", tag: "Pipelines" },
      { name: "PostgreSQL, Cosmos DB, DynamoDB", tag: "Databases" },
      { name: "Redis", tag: "Cache" },
      { name: "Kafka, RabbitMQ", tag: "Messaging" }
    ]
  },
  {
    category: "Security and Governance",
    description: "Access, secrets and retention",
    iconName: "Shield",
    skills: [
      { name: "RBAC, JWT, MSAL", tag: "Access" },
      { name: "Key Vault, managed identities", tag: "Secrets" },
      { name: "Data retention and audit logging", tag: "Governance" }
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "agentic-rag-assistant",
    title: "Agentic RAG Assistant",
    tagline: "LangGraph agent that cites its sources",
    description: "Answers questions for staff at a fictional clinic. The agent chooses between searching policy documents and checking appointment slots, and says so when it finds nothing.",
    architecture: [
      "LangGraph agent loop with tool calling, per-session memory and a step limit",
      "Local embeddings in Chroma, with a similarity cutoff",
      "Labelled retrieval evaluation that runs with the tests",
      "Runs without an API key in a rule-based mode; OpenAI and Azure OpenAI are configurable"
    ],
    techStack: ["Python", "FastAPI", "LangGraph", "Chroma", "React", "TypeScript"],
    metrics: ["Right passage in top 3 for 18 of 20 test questions"],
    category: "demo",
    featured: true,
    url: "https://github.com/Anusha-Yammada/agentic-rag-assistant"
  },
  {
    id: "approval-workflow",
    title: "Approval Workflow",
    tagline: "LangGraph workflow that waits for a person",
    description: "Triages a support ticket, proposes an action, and pauses for approval when the action costs money or the ticket is critical. Steps are rule-based and actions are simulated.",
    architecture: [
      "Pauses with LangGraph interrupt and resumes from a checkpoint",
      "Rejected tickets never reach the execute step",
      "A second decision on the same ticket is refused",
      "Each step records its output and measured duration"
    ],
    techStack: ["Python", "FastAPI", "LangGraph", "React", "TypeScript"],
    metrics: [],
    category: "demo",
    featured: true,
    url: "https://github.com/Anusha-Yammada/multi-agent-workflow"
  },
  {
    id: "seismic",
    title: "Seismic",
    tagline: "Healthcare consultation and analytics platform",
    description: "Turns appointment data, consultation recordings and transcripts into structured post-visit notes and reports for clinicians. I work on it as part of a team.",
    architecture: [
      "FastAPI and Node.js services with React interfaces",
      "Transcription and drafting with Azure Speech and Azure OpenAI",
      "Event-driven processing with Event Grid and Service Bus",
      "Role-based access and clinic-level data separation"
    ],
    techStack: ["Python", "FastAPI", "Node.js", "React", "Azure OpenAI", "Cosmos DB", "Databricks"],
    metrics: [],
    category: "work",
    featured: false
  },
  {
    id: "data-coffee",
    title: "Data Coffee",
    tagline: "Data pipeline and AI model workspace",
    description: "Lets teams register data sources, configure pipelines, follow run history and KPIs, and compare models from several providers. I work on it as part of a team.",
    architecture: [
      "Pipeline screens with search, filters and a KPI dashboard",
      "Chat with streaming across OpenAI, Anthropic and Google models",
      "Azure deployment with Static Web Apps, App Service, Cosmos DB and Databricks"
    ],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "Azure", "Databricks"],
    metrics: [],
    category: "work",
    featured: false
  }
];
