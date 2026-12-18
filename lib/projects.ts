export const filters = ["All Projects", "Generative AI", "Agentic AI", "Full Stack", "Backend", "Cloud & DevOps", "Research", "Web"] as const;

type Project = {
  title: string;
  categories: (typeof filters)[number][];
  status: string;
  description: string;
  stack: string[];
  details: string[];
  flow?: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Multi-Domain Agentic RAG Assistant",
    categories: ["Generative AI", "Agentic AI"],
    status: "In development",
    description: "A study assistant that chooses which subject to search before answering a question about Python, machine learning or data visualization.",
    stack: ["Python", "LangGraph", "LangChain", "Groq API", "Hugging Face", "RAG"],
    details: [
      "Searching all textbooks together can mix unrelated passages. PyPDF extracts the text and a recursive splitter creates chunks for three separate subject indexes.",
      "Sentence Transformers produce vector embeddings. Each InMemoryVectorStore is saved and loaded again without reprocessing the PDFs.",
      "A StateGraph routes tool calls through ToolNode. Each search returns the three closest passages. GPT-OSS-120B can call multiple tools or answer directly when retrieval is unnecessary."
    ],
    flow: ["Question", "LangGraph agent", "Tool selection", "Subject index", "Semantic search", "Top 3 passages", "Groq response"],
    github: "https://github.com/DivyanshAhuja08/Agentic-RAG-Study-Chatbot",
  },
  {
    title: "CloudStream",
    categories: ["Cloud & DevOps", "Backend"],
    status: "Jul - Aug 2026",
    description: "A serverless video pipeline that converts one upload into 480p, 720p and 1080p versions, HLS streams and thumbnails.",
    stack: ["AWS Lambda", "S3", "SQS", "DynamoDB", "Docker", "FFmpeg", "HLS"],
    details: [
      "Encoding runs asynchronously so uploads do not wait for transcoding. SQS queues jobs and a dead-letter queue holds failed jobs.",
      "Deployed containerized FFmpeg through ECR, resolving Lambda architecture and IAM permission issues while testing with real videos.",
      "DynamoDB tracks processing status and output locations."
    ],
    flow: ["S3 upload", "SQS job", "Lambda / Docker", "FFmpeg", "HLS + thumbnails"],
  },
  {
    title: "IRFIS",
    categories: ["Full Stack", "Backend"],
    status: "Aug - Sep 2025",
    description: "Indian Railway Fitting Identification System. A QR scan connects a railway fitting to its history, from manufacture to field inspection.",
    stack: ["React", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    details: [
      "University-level Smart India Hackathon selection for a Ministry of Railways problem statement.",
      "Centralized lot and part records connect inspections, warranty dates and replacement requests. QR identification helps field teams trace individual assets.",
      "Modular Node.js services and optimized database queries support the dashboard and its REST API."
    ],
    flow: ["React dashboard", "QR scan", "Express REST API", "Part and inspection services", "MongoDB"],
    github: "https://github.com/DivyanshAhuja08/FULLSTACK_23BCS11778_KRG1A/tree/main/IRFIS-FS-Project",
  },
  {
    title: "Adaptive Cache Architecture Research",
    categories: ["Research"],
    status: "IIT Ropar / 2025",
    description: "Studied how randomizing cache placement affects hardware security and processor performance.",
    stack: ["C++", "ChampSim", "Cache simulation"],
    details: ["Compared CEASER, CEASER-S and ScatterCache using cache misses and instructions per cycle to study the cost of side-channel mitigation."],
  },
  {
    title: "CryptoVault",
    categories: ["Full Stack"],
    status: "Personal project",
    description: "A cryptocurrency dashboard bringing market prices, daily changes, exchanges and news into one interface.",
    stack: ["React", "JavaScript", "REST APIs", "CSS"],
    details: ["React Hooks handle asynchronous requests, with reusable components and dynamic routes for market information."],
  },
  {
    title: "Airport Finder",
    categories: ["Web"],
    status: "Web application",
    description: "Search for airports and explore airport information in a web browser.",
    stack: ["JavaScript"],
    details: ["The browser interface presents airport information for a search without requiring a separate app."],
    github: "https://github.com/DivyanshAhuja08/Airport-finder",
    demo: "https://divyanshahuja08.github.io/Airport-finder/",
  },
  {
    title: "Divfy",
    categories: ["Web"],
    status: "Personal project",
    description: "Browse movies and TV series in one place.",
    stack: ["JavaScript"],
    details: ["A browser-based project focused on discovering movies and television series."],
    github: "https://github.com/DivyanshAhuja08/Divfy",
  },
];
