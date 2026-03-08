const jobs = [
  {
    id: "job-101",
    title: "Senior Frontend Engineer",
    company: "NovaStack Labs",
    location: "Bengaluru, India",
    mode: "Hybrid",
    type: "Full-time",
    experience: "Senior",
    salaryMin: 2200000,
    salaryMax: 3200000,
    postedAt: "2026-02-28",
    description:
      "Lead modern React initiatives, mentor developers, and partner with product teams to ship polished, high-performance interfaces.",
    responsibilities: [
      "Architect scalable frontend systems using React and modern tooling.",
      "Drive accessibility and performance standards across product surfaces.",
      "Collaborate with designers and backend teams for seamless user journeys."
    ],
    requirements: [
      "6+ years of frontend development experience.",
      "Strong command of React, JavaScript, and state management.",
      "Experience with design systems and performance optimization."
    ],
    tags: ["React", "Design Systems", "Performance"],
    logoText: "NS"
  },
  {
    id: "job-102",
    title: "AI Product Designer",
    company: "PixelMind AI",
    location: "Remote",
    mode: "Remote",
    type: "Full-time",
    experience: "Mid",
    salaryMin: 1400000,
    salaryMax: 2100000,
    postedAt: "2026-02-27",
    description:
      "Design conversational and data-heavy product experiences for AI-first workflows across web and mobile platforms.",
    responsibilities: [
      "Translate ambiguous AI capabilities into intuitive user journeys.",
      "Prototype and validate features with user testing loops.",
      "Partner with engineering to maintain consistency in shipped UI."
    ],
    requirements: [
      "3+ years in product design for B2B or SaaS products.",
      "Portfolio showing end-to-end problem-solving.",
      "Ability to work closely with data and research teams."
    ],
    tags: ["Figma", "UX Research", "AI UX"],
    logoText: "PM"
  },
  {
    id: "job-103",
    title: "Machine Learning Engineer",
    company: "QuantArc Systems",
    location: "Hyderabad, India",
    mode: "Onsite",
    type: "Full-time",
    experience: "Mid",
    salaryMin: 1800000,
    salaryMax: 2800000,
    postedAt: "2026-02-26",
    description:
      "Build and deploy machine learning pipelines powering recommendation and ranking systems at production scale.",
    responsibilities: [
      "Train, evaluate, and ship ML models into production workflows.",
      "Create feature pipelines and monitoring dashboards.",
      "Partner with platform and product teams on model impact."
    ],
    requirements: [
      "Strong Python and machine learning fundamentals.",
      "Experience with model deployment and MLOps practices.",
      "Comfort with SQL and data infrastructure."
    ],
    tags: ["Python", "MLOps", "NLP"],
    logoText: "QA"
  },
  {
    id: "job-104",
    title: "Junior React Developer",
    company: "BrightForge Tech",
    location: "Chennai, India",
    mode: "Hybrid",
    type: "Full-time",
    experience: "Junior",
    salaryMin: 700000,
    salaryMax: 1100000,
    postedAt: "2026-02-25",
    description:
      "Contribute to customer-facing dashboards and internal tooling under guidance from senior engineers.",
    responsibilities: [
      "Implement reusable UI components and pages in React.",
      "Fix bugs and support performance improvements.",
      "Write unit tests for critical features."
    ],
    requirements: [
      "1+ year experience with JavaScript and React.",
      "Understanding of APIs and asynchronous flows.",
      "Strong communication and curiosity."
    ],
    tags: ["React", "JavaScript", "Testing"],
    logoText: "BF"
  },
  {
    id: "job-105",
    title: "Product Manager - Growth",
    company: "ScaleGrid",
    location: "Mumbai, India",
    mode: "Onsite",
    type: "Full-time",
    experience: "Senior",
    salaryMin: 2400000,
    salaryMax: 3600000,
    postedAt: "2026-02-24",
    description:
      "Own growth strategy for a fast-scaling B2B product with deep experimentation and analytics.",
    responsibilities: [
      "Define and prioritize roadmap for acquisition and retention.",
      "Drive cross-functional execution with design and engineering.",
      "Establish success metrics and experimentation cadence."
    ],
    requirements: [
      "5+ years of product management experience.",
      "Strong analytics and experimentation mindset.",
      "Track record in growth-focused product delivery."
    ],
    tags: ["Product", "Growth", "Analytics"],
    logoText: "SG"
  },
  {
    id: "job-106",
    title: "DevOps Engineer",
    company: "CloudPulse",
    location: "Pune, India",
    mode: "Hybrid",
    type: "Contract",
    experience: "Mid",
    salaryMin: 1500000,
    salaryMax: 2400000,
    postedAt: "2026-02-23",
    description:
      "Automate CI/CD pipelines and improve reliability for microservice deployments in cloud-native environments.",
    responsibilities: [
      "Maintain infrastructure-as-code and deployment templates.",
      "Improve observability and incident response readiness.",
      "Collaborate with engineering teams on release quality."
    ],
    requirements: [
      "Experience with AWS or GCP infrastructure.",
      "Comfort with Docker and Kubernetes.",
      "Hands-on CI/CD and monitoring tools knowledge."
    ],
    tags: ["AWS", "Kubernetes", "CI/CD"],
    logoText: "CP"
  },
  {
    id: "job-107",
    title: "Data Analyst",
    company: "InsightOrbit",
    location: "Remote",
    mode: "Remote",
    type: "Part-time",
    experience: "Junior",
    salaryMin: 600000,
    salaryMax: 900000,
    postedAt: "2026-02-22",
    description:
      "Transform business data into dashboards and insights that guide product and go-to-market decisions.",
    responsibilities: [
      "Build automated reports and executive dashboards.",
      "Partner with teams to track KPI health.",
      "Perform ad-hoc analyses for growth experiments."
    ],
    requirements: [
      "Strong SQL and spreadsheet proficiency.",
      "Basic data visualization and storytelling skills.",
      "Attention to detail and communication clarity."
    ],
    tags: ["SQL", "BI", "Dashboards"],
    logoText: "IO"
  },
  {
    id: "job-108",
    title: "Backend Engineer - Node.js",
    company: "RouteRocket",
    location: "Delhi, India",
    mode: "Onsite",
    type: "Full-time",
    experience: "Mid",
    salaryMin: 1600000,
    salaryMax: 2500000,
    postedAt: "2026-02-21",
    description:
      "Develop robust APIs and distributed services for real-time logistics and fulfillment workflows.",
    responsibilities: [
      "Design and maintain reliable REST APIs.",
      "Optimize database performance and schema design.",
      "Implement observability and alerting best practices."
    ],
    requirements: [
      "3+ years with Node.js and backend systems.",
      "Experience with relational databases.",
      "Understanding of distributed system fundamentals."
    ],
    tags: ["Node.js", "API", "PostgreSQL"],
    logoText: "RR"
  },
  {
    id: "job-109",
    title: "QA Automation Engineer",
    company: "TestSphere",
    location: "Remote",
    mode: "Remote",
    type: "Contract",
    experience: "Mid",
    salaryMin: 1100000,
    salaryMax: 1700000,
    postedAt: "2026-02-20",
    description:
      "Improve release confidence by building scalable automation suites across web and API layers.",
    responsibilities: [
      "Build automation suites for regression and smoke testing.",
      "Integrate tests into CI pipelines.",
      "Work with developers to prevent quality regressions."
    ],
    requirements: [
      "Hands-on test automation with modern frameworks.",
      "API testing and CI tooling experience.",
      "Detail-oriented debugging and reporting skills."
    ],
    tags: ["Automation", "Cypress", "API Testing"],
    logoText: "TS"
  },
  {
    id: "job-110",
    title: "AI Research Intern",
    company: "DeepNest Labs",
    location: "Bengaluru, India",
    mode: "Onsite",
    type: "Internship",
    experience: "Entry",
    salaryMin: 360000,
    salaryMax: 600000,
    postedAt: "2026-02-19",
    description:
      "Assist research scientists on model benchmarking, experiment tracking, and literature synthesis.",
    responsibilities: [
      "Run controlled experiments and summarize findings.",
      "Prepare clean datasets and evaluation scripts.",
      "Document insights and contribute to internal reports."
    ],
    requirements: [
      "Academic grounding in ML or related fields.",
      "Python coding and experiment discipline.",
      "Strong writing and analytical skills."
    ],
    tags: ["Research", "Python", "LLMs"],
    logoText: "DN"
  }
];

export default jobs;
