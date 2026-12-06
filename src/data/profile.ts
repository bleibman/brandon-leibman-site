export interface Experience {
  company: string;
  title: string;
  start: string;
  end: string;
  location: string;
  bullets: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  link?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Education {
  school: string;
  degree: string;
  dates?: string;
}

export interface Profile {
  name: string;
  firstName: string;
  initials: string;
  headline: string;
  tagline: string;
  about: string[];
  location: string;
  links: {
    linkedin?: string;
    github?: string;
    email?: string;
    resume?: string;
  };
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  terminalLines: string[];
}

const profile: Profile = {
  name: "Brandon Leibman",
  firstName: "Brandon",
  initials: "BL",
  headline:
    "GenAI Applications Engineer @ Accenture Federal Services | MSBA Candidate, CMU Tepper | MPP",
  tagline:
    "I build generative AI applications in the public sector — systems that turn dense, unstructured information into grounded, trustworthy decision support.",
  about: [
    "I build generative AI applications in the public sector — systems that turn dense, unstructured information into grounded, trustworthy decision support.",
    "Currently pursuing an MSBA at Carnegie Mellon's Tepper School (2026–2028), with a background in business intelligence and an MPP from Georgetown.",
    "Always happy to talk about applied AI and analytics.",
  ],
  location: "Washington, D.C.",
  links: {
    linkedin: "https://www.linkedin.com/in/brandon-leibman",
    github: "https://github.com/bleibman",
  },
  experience: [
    {
      company: "Accenture Federal Services",
      title: "Generative AI Applications Engineer",
      start: "Aug 2026",
      end: "Present",
      location: "Washington, D.C.",
      bullets: [],
    },
    {
      company: "Luxury Pet Hotel Investments, LLC",
      title: "Business Intelligence Analyst",
      start: "Aug 2025",
      end: "Jun 2026",
      location: "Washington, D.C.",
      bullets: [
        "Co-created Retriever, a custom internal analytics platform (FastAPI on Render, React on Vercel, PostgreSQL/Supabase), and designed enterprise-wide KPI dashboards spanning operations, finance, HR, and development across 15 resort properties.",
        "Built and deployed Ask Retriever, a RAG application using Voyage embeddings and Claude that performs natural-language-to-SQL querying of analytics data and on-demand summarization of SOPs and leases.",
        "Built a customer analytics suite tracking Customer Acquisition Cost, Churn Rate, and Lifetime Value across all properties.",
        "Architected data schemas and pipelines powering predictive analytics on booking pace, occupancy, and revenue across all 15 properties.",
      ],
    },
    {
      company: "Luxury Pet Hotel Investments, LLC",
      title: "Financial Analyst",
      start: "Jul 2024",
      end: "Aug 2025",
      location: "Washington, D.C.",
      bullets: [
        "Standardized SOPs across finance operations (T&E, bill pay, labor management, and royalty reporting), improving compliance and reducing processing errors.",
        "Developed an automated daily revenue and occupancy forecasting model that compared actuals vs. budget.",
        "Created a labor margin model to identify cost-saving opportunities across 10+ resorts, reducing variance by 10%.",
        "Streamlined company-wide spend management through process automation in Ramp, cutting manual work by 5 hours per week.",
      ],
    },
    {
      company: "Georgetown University",
      title: "Teaching Assistant",
      start: "Aug 2023",
      end: "May 2024",
      location: "Washington, D.C.",
      bullets: [
        "Taught 40+ graduate students the foundations of coding in Stata with applications in data cleaning, aggregation, and visualization.",
      ],
    },
    {
      company: "U.S. International Development Finance Corporation",
      title: "Structured Finance & Insurance Intern",
      start: "May 2023",
      end: "Aug 2023",
      location: "Washington, D.C.",
      bullets: [
        "Conducted financial modeling and risk analysis for international investment projects, incorporating liquidity and efficiency ratios to guide portfolio strategy.",
        "Authored due diligence questionnaires that standardized evaluation of financial intermediaries.",
      ],
    },
    {
      company: "BNAC Investments",
      title: "Business Intern",
      start: "Aug 2021",
      end: "Aug 2022",
      location: "Lisbon, Portugal",
      bullets: [
        "Consolidated and analyzed P&L statements across multiple portfolio companies, identifying $100K+ in cost savings opportunities.",
        "Built a revenue projection model for VIP Chauffeurs that generated $500K in new business opportunities.",
      ],
    },
    {
      company: "Kirkland & Ellis",
      title: "Personal Intern to Senior Partner",
      start: "Jul 2020",
      end: "Sep 2020",
      location: "New York, NY",
      bullets: [],
    },
    {
      company: "Kirkland & Ellis",
      title: "Business Development Intern, Restructuring Division",
      start: "Jun 2019",
      end: "Aug 2019",
      location: "New York, NY",
      bullets: [
        "Authored slide decks compiling data from past real estate transactions to be presented to prospective clients.",
        "Supported various restructuring business deals both domestically and globally.",
      ],
    },
    {
      company: "Five Mile Capital",
      title: "Financial Analyst & Underwriter",
      start: "Jun 2016",
      end: "Aug 2016",
      location: "New York, NY",
      bullets: [],
    },
  ],
  projects: [
    {
      name: "Retriever",
      description:
        "Custom internal analytics platform with enterprise-wide KPI dashboards spanning operations, finance, HR, and development across 15 resort properties.",
      tech: ["React", "FastAPI", "PostgreSQL", "Supabase", "Vercel", "Render"],
    },
    {
      name: "Ask Retriever",
      description:
        "Retrieval-Augmented Generation application that performs natural-language-to-SQL querying of analytics data and on-demand summarization of SOPs and leases.",
      tech: ["Python", "Claude API", "Voyage Embeddings", "RAG", "SQL"],
    },
    {
      name: "Customer Analytics Suite",
      description:
        "Analytics suite tracking Customer Acquisition Cost, Churn Rate, and Lifetime Value to monitor retention, new-customer economics, and reactivation across all properties.",
      tech: ["Python", "SQL", "Data Visualization", "PostgreSQL"],
    },
  ],
  skills: [
    {
      group: "AI",
      items: [
        "Generative AI",
        "LLMs",
        "AI Agents",
        "Retrieval-Augmented Generation (RAG)",
        "Prompt Engineering",
        "Vector Databases",
        "Machine Learning",
        "Anthropic Claude API",
        "Claude Code",
      ],
    },
    {
      group: "Software",
      items: [
        "Python",
        "TypeScript",
        "SQL",
        "React",
        "Next.js",
        "FastAPI",
        "Full Stack Development",
        "API Development",
        "Software Architecture",
        "Software Engineering",
        "Git & GitHub",
        "YAML",
      ],
    },
    {
      group: "Data & Databases",
      items: [
        "Data Engineering",
        "ETL Pipelines",
        "Data Warehouse ETL Testing",
        "Data Modeling",
        "PostgreSQL",
        "Supabase",
        "Database Management",
        "Database Optimization & Tuning",
        "Database Performance Management",
        "Database Activity Monitoring",
        "Geospatial Technologies",
      ],
    },
    {
      group: "Databricks",
      items: [
        "Databricks Platform",
        "Databricks Lakeflow",
        "Databricks Catalog Explorer",
        "Databricks Asset Bundles",
        "Databricks AI/BI Genie",
        "Databricks Genie Ontology",
        "Databricks App Builder",
      ],
    },
    {
      group: "Analytics & Business",
      items: [
        "Business Intelligence Reporting",
        "Data Visualization",
        "Budgeting & Forecasting",
        "Financial Modeling",
        "Accounts Payable Processes",
        "Microsoft Excel",
        "Google Workspace",
        "Stata",
      ],
    },
  ],
  education: [
    {
      school: "Carnegie Mellon University — Tepper School of Business",
      degree: "Master of Science, Business Analytics",
      dates: "2026 – 2028",
    },
    {
      school: "Georgetown University",
      degree: "Master of Public Policy",
    },
    {
      school: "Colby College",
      degree: "B.A., Political Science & Government",
    },
  ],
  terminalLines: [
    "$ whoami",
    "brandon-leibman",
    "$ cat role.txt",
    "GenAI Applications Engineer @ Accenture Federal Services",
    '$ echo $EDUCATION',
    "MSBA — CMU Tepper | MPP — Georgetown",
    '$ python -c "print(\'Hello, world!\')"',
    "Hello, world!",
  ],
};

export default profile;
