export interface TimelineMilestone {
  id: string;
  date: string;
  year: string;
  category: "Education" | "Product" | "Recognition" | "Leadership";
  title: string;
  summary: string;
  detail: string;
  mediaKey?: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  status: string;
  statusTone: "live" | "development" | "prototype";
  summary: string;
  contextNote: string;
  capabilities: string[];
  visionItems?: string[];
  stack: string[];
  links: { label: string; url: string }[];
  accentColor: string;
  secondaryAccent: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  distinction: string;
  category: "Academic Olympiad" | "Diagnostic Assessment" | "Leadership & Fellowship";
  notes: string;
  mediaKey?: string;
}

export interface SiliconNode {
  id: string;
  code: string;
  title: string;
  domain: string;
  layer: string;
  summary: string;
  deepDive: string;
  specs: string[];
  coordinates: { x: number; y: number };
}

export interface WorkingNote {
  id: string;
  index: string;
  title: string;
  domain: string;
  stage: "Research Thread" | "Architectural Note" | "Systems Inquiry";
  abstract: string;
}

export const INTEREST_DISCIPLINES = [
  "Artificial Intelligence",
  "Software Engineering",
  "Mathematics",
  "Physics & Science",
  "Product Design",
  "Entrepreneurship",
  "Aerospace Engineering",
  "Computing Architecture",
  "Education Technology",
] as const;

export const LANGUAGES_SPOKEN = [
  { language: "English", proficiency: "Fluent" },
  { language: "German", proficiency: "Fluent (12 Years in Germany)" },
  { language: "Hindi", proficiency: "Conversational Exposure" },
  { language: "French", proficiency: "Academic Exposure" },
] as const;

export const JOURNEY_MILESTONES: TimelineMilestone[] = [
  {
    id: "gymnasium-coswig",
    date: "August 2023",
    year: "2023",
    category: "Education",
    title: "Began Studying at Gymnasium Coswig, Germany",
    summary: "Entered secondary academic studies in Saxony, Germany.",
    detail:
      "Built rigorous foundations in mathematics, natural sciences, and analytical reasoning within the German Gymnasium curriculum after growing up in Germany.",
  },
  {
    id: "relocation-ahmedabad",
    date: "July 2025",
    year: "2025",
    category: "Education",
    title: "Relocated to Ahmedabad, India",
    summary: "Transitioned after approximately twelve years in Germany.",
    detail:
      "Moved to Ahmedabad, India, bringing together a cross-cultural European-Indian perspective and accelerating independent software engineering and product building.",
  },
  {
    id: "the-1-inception",
    date: "2025",
    year: "2025",
    category: "Product",
    title: "Began Developing THE 1",
    summary: "Architected the initial unified student productivity system.",
    detail:
      "Started building THE 1 from first principles to unify fragmented academic tools—notes, schedules, revision, and structured study workflows—into a single cohesive environment.",
  },
  {
    id: "sof-gold-2025",
    date: "2025",
    year: "2025",
    category: "Recognition",
    title: "Mathematics Gold Medal of Excellence",
    summary: "Awarded SOF Mathematics Gold Medal of Excellence.",
    detail:
      "Recognized for top mathematical problem-solving performance in the Science Olympiad Foundation (SOF) examination.",
    mediaKey: "certSofMath",
    highlight: true,
  },
  {
    id: "the-1-ai-workspace",
    date: "2026",
    year: "2026",
    category: "Product",
    title: "Expanded THE 1 into an AI-Powered Student Workspace",
    summary: "Integrated AI tutoring, revision engines, quizzes, and presentations.",
    detail:
      "Evolved THE 1 beyond personal organization into an intelligent academic workspace combining AI Tutor assistance with Study Library, Homework, Revision, and Presentation workflows.",
    highlight: true,
  },
  {
    id: "adis-school-pilot",
    date: "2026",
    year: "2026",
    category: "Product",
    title: "Introduced THE 1 to an ADIS School Pilot",
    summary: "Real-world classroom and student deployment at Ahmedabad International School.",
    detail:
      "Brought THE 1 into an active school pilot environment at Ahmedabad International School (ADIS) to test usability, student workflows, and iterative product feedback.",
    highlight: true,
  },
  {
    id: "student-leadership-2026",
    date: "2026",
    year: "2026",
    category: "Leadership",
    title: "Joined Student Leadership & School Initiatives",
    summary: "Active participation in Student Council and Round Square Student Committee (2026–27).",
    detail:
      "Contributed to student governance, peer initiatives, and internationalist school leadership frameworks.",
    mediaKey: "certRoundSquare",
  },
  {
    id: "kerniqos-start",
    date: "2026",
    year: "2026",
    category: "Product",
    title: "Began Developing KerniqOS",
    summary: "Initiated an integrated product-creation ecosystem.",
    detail:
      "Started engineering KerniqOS to explore an end-to-end environment bridging ideation, AI-assisted software creation, testing, agents, and deployment.",
  },
  {
    id: "aarambh-gaze",
    date: "2026",
    year: "2026",
    category: "Product",
    title: "Developed Aarambh Gaze for the Festival of Hope",
    summary: "Webcam-based eye and head tracking accessibility exploration.",
    detail:
      "Built Aarambh Gaze for the Festival of Hope to investigate hands-free browser and computer interaction for individuals with significant motor disabilities.",
  },
  {
    id: "ongoing-exploration-2026",
    date: "2026",
    year: "2026",
    category: "Education",
    title: "Continued Exploring AI, Engineering & Product Development",
    summary: "Deepening systems-level understanding across software, silicon, and aerospace.",
    detail:
      "Focused on fundamental computing architecture, semiconductor design, AI systems, and shipping practical software products.",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "the-1",
    index: "01",
    name: "THE 1",
    tagline: "UNIFIED AI-POWERED STUDENT WORKSPACE",
    status: "Active Product · ADIS School Pilot",
    statusTone: "live",
    summary:
      "An AI-powered student workspace designed to bring learning, productivity, organisation, and intelligent assistance into one cohesive environment. Introduced through a school pilot at Ahmedabad International School.",
    contextNote:
      "Engineered from the ground up to replace scattered notebooks, timers, and disconnected study apps with one calm, structured workspace.",
    capabilities: [
      "AI Tutor",
      "Notes",
      "Timetable",
      "Study Library",
      "Homework",
      "Revision",
      "Quizzes",
      "Presentations",
      "Productivity Tools",
    ],
    stack: ["TypeScript", "React", "AI Workflows", "Structured Knowledge Engine", "Cloud Sync"],
    links: [{ label: "Launch THE 1", url: "https://the-1.app/" }],
    accentColor: "#2563EB",
    secondaryAccent: "#38BDF8",
  },
  {
    id: "kerniqos",
    index: "02",
    name: "KERNIQOS",
    tagline: "BUILD BEYOND LIMITS.",
    status: "Active Development · Architectural Ecosystem",
    statusTone: "development",
    summary:
      "KerniqOS explores an integrated ecosystem for turning ideas into real technology products—connecting early concept structuring with AI-assisted engineering, testing, agents, and deployment.",
    contextNote:
      "Currently under active architectural development. The roadmap below reflects the full system vision being built incrementally rather than completed production modules.",
    capabilities: [
      "Core Workspace Architecture",
      "AI-Assisted Code & Product Workflows",
      "Modular Agent & Integration Foundations",
    ],
    visionItems: [
      "Idea Development",
      "AI-Assisted Creation",
      "Software Development",
      "Testing & Debugging",
      "Agents & Integrations",
      "Publishing & Hosting",
      "Analytics & Product Growth",
    ],
    stack: ["Systems Architecture", "AI Agents", "Developer Tooling", "TypeScript", "Web Platform"],
    links: [
      { label: "Explore KerniqOS", url: "https://kerniq.the-1.app/" },
      { label: "GitHub Organization", url: "https://github.com/KerniqOS" },
    ],
    accentColor: "#7C3AED",
    secondaryAccent: "#2563EB",
  },
  {
    id: "aarambh-gaze",
    index: "03",
    name: "AARAMBH GAZE",
    tagline: "ACCESSIBLE CAMERA-DRIVEN HUMAN-COMPUTER INTERACTION",
    status: "Concept & Prototype · Festival of Hope 2026",
    statusTone: "prototype",
    summary:
      "An accessibility-focused technology project developed for the Festival of Hope exploring standard webcam-based eye and head tracking to make digital interaction more accessible to people with significant motor disabilities.",
    contextNote:
      "Presented as an assistive software exploration utilizing consumer webcams without specialized hardware. Not a medically validated device.",
    capabilities: [
      "Camera-Based Interaction",
      "Eye Movement Tracking",
      "Head Movement Tracking",
      "Accessible Web Navigation",
      "Dwell-Triggered Alternative Input",
    ],
    stack: ["Computer Vision", "Browser Media APIs", "Real-Time Landmark Tracking", "Accessible UI"],
    links: [],
    accentColor: "#38BDF8",
    secondaryAccent: "#2563EB",
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: "sof-math-2025",
    title: "SOF Mathematics Gold Medal of Excellence",
    issuer: "Science Olympiad Foundation (SOF)",
    period: "2025",
    distinction: "Gold Medal of Excellence",
    category: "Academic Olympiad",
    notes: "Awarded for high-percentile mathematical aptitude and competitive problem solving.",
    mediaKey: "certSofMath",
  },
  {
    id: "asset-math",
    title: "ASSET Mathematics Distinction",
    issuer: "Educational Initiatives — ASSET",
    period: "Verified Assessment",
    distinction: "98th Percentile · Gold",
    category: "Diagnostic Assessment",
    notes: "Demonstrated conceptual mastery and analytical reasoning in the top 2% of tested peers.",
    mediaKey: "certAssetMath",
  },
  {
    id: "asset-science",
    title: "ASSET Science Distinction",
    issuer: "Educational Initiatives — ASSET",
    period: "Verified Assessment",
    distinction: "93rd Percentile · Silver",
    category: "Diagnostic Assessment",
    notes: "Recognized for strong scientific reasoning and cross-disciplinary application.",
    mediaKey: "certAssetScience",
  },
  {
    id: "round-square-2026",
    title: "Round Square Student Committee",
    issuer: "School Leadership Appointment",
    period: "2026–27",
    distinction: "Committee Member",
    category: "Leadership & Fellowship",
    notes: "Selected to serve on the Round Square Student Committee for the 2026–27 academic term.",
    mediaKey: "certRoundSquare",
  },
  {
    id: "student-council",
    title: "Student Council & Academic Recognition",
    issuer: "School Governance & Faculty",
    period: "2026",
    distinction: "Student Leadership & Academic Standing",
    category: "Leadership & Fellowship",
    notes: "Active participation in Student Council representation alongside consistent academic performance.",
  },
  {
    id: "internshala-partner",
    title: "Internshala Student Partner",
    issuer: "Internshala",
    period: "Verified Recognition",
    distinction: "Student Partner",
    category: "Leadership & Fellowship",
    notes: "Recognized campus/student representative fostering skill-building and peer learning initiatives.",
    mediaKey: "certInternshala",
  },
];

export const SILICON_NODES: SiliconNode[] = [
  {
    id: "gaafet",
    code: "NODE // 01",
    title: "GAAFET Nanosheet Transistors",
    domain: "Semiconductor Manufacturing",
    layer: "Front-End-of-Line (FEOL) Silicon",
    summary:
      "Gate-All-Around Field-Effect Transistors wrap the gate completely around horizontal silicon nanosheets, overcoming FinFET short-channel leakage at sub-3nm nodes.",
    deepDive:
      "Understanding how electrostatic channel control scales when quantum tunneling challenges classical planar and FinFET geometries—and why nanosheet width tuning unlocks simultaneous performance and power efficiency.",
    specs: ["Sub-3nm Process Nodes", "4-Side Electrostatic Gate Control", "EUV Lithography Stack"],
    coordinates: { x: 26, y: 34 },
  },
  {
    id: "tensor-core",
    code: "NODE // 02",
    title: "Tensor & Matrix Compute Units",
    domain: "AI & LLM Hardware Acceleration",
    layer: "Systolic Array Execution Engine",
    summary:
      "Specialized systolic arrays execute dense fused multiply-accumulate (MAC) operations in parallel, driving transformer attention and neural inference throughput.",
    deepDive:
      "Large Language Models are fundamentally bounded by matrix multiplication throughput and memory bandwidth. Inspecting quantization (FP8/INT4) and KV-cache locality reveals how software architectures map onto silicon.",
    specs: ["Systolic Dataflow", "Mixed-Precision FP16 / FP8", "Transformer Attention Kernels"],
    coordinates: { x: 64, y: 28 },
  },
  {
    id: "interconnect",
    code: "NODE // 03",
    title: "High-Bandwidth Interconnect & SRAM Cache",
    domain: "Computing Architecture",
    layer: "On-Die Fabric & Memory Hierarchy",
    summary:
      "Low-latency mesh fabrics and multi-level SRAM hierarchies prevent compute units from stalling on off-chip DRAM memory walls.",
    deepDive:
      "Moving a single byte from off-package memory consumes orders of magnitude more energy than performing arithmetic on it. Modern chiplet interconnects and on-die SRAM solve data movement bottlenecks.",
    specs: ["Cache Coherency Mesh", "Sub-Nanosecond SRAM Access", "Chiplet Die-to-Die PHY"],
    coordinates: { x: 48, y: 56 },
  },
  {
    id: "aerospace-telemetry",
    code: "NODE // 04",
    title: "Deterministic Control & Aerospace Telemetry",
    domain: "Aerospace & Real-Time Systems",
    layer: "Fault-Tolerant Embedded Compute",
    summary:
      "Radiation-aware avionics and real-time sensor fusion loops require deterministic execution guarantees where milliseconds define physical stability.",
    deepDive:
      "Studying how guidance, navigation, and control (GNC) systems balance triple-modular redundancy with strict thermal and mass budgets.",
    specs: ["Real-Time Deterministic Loops", "Sensor Fusion & GNC", "Thermal & Power Envelopes"],
    coordinates: { x: 74, y: 68 },
  },
  {
    id: "software-runtime",
    code: "NODE // 05",
    title: "AI Systems & Product Runtime Layer",
    domain: "Software Engineering & Product Design",
    layer: "Application & Agent Orchestration",
    summary:
      "Where raw silicon capability transforms into calm, human-centred tools like THE 1, KerniqOS, and camera-based accessibility interfaces.",
    deepDive:
      "True engineering fluency spans the full stack—from transistor physics and memory hierarchy up to sub-16ms UI frame budgets and intuitive human workflows.",
    specs: ["60fps GPU-Composited UI", "Low-Latency AI Pipelines", "Human-Centred Ergonomics"],
    coordinates: { x: 28, y: 70 },
  },
];

export const WORKING_NOTES: WorkingNote[] = [
  {
    id: "note-01",
    index: "NOTE // 01",
    title: "Designing Calm AI Workspaces for Students Without Cognitive Overload",
    domain: "Education Technology · Product Architecture",
    stage: "Architectural Note",
    abstract:
      "Field observations from building THE 1 and introducing it in a school pilot: why intelligence should stay invisible until needed rather than cluttering the interface.",
  },
  {
    id: "note-02",
    index: "NOTE // 02",
    title: "From Nanosheets to Neural Networks: Why Software Builders Should Study Silicon",
    domain: "Computing Architecture · Semiconductors",
    stage: "Systems Inquiry",
    abstract:
      "Exploring how memory bandwidth limits, cache hierarchy, and GAAFET transistor scaling directly shape what is computationally practical in modern AI systems.",
  },
  {
    id: "note-03",
    index: "NOTE // 03",
    title: "Zero-Hardware Assistive Interfaces Using Consumer Webcams & Dwell Mechanics",
    domain: "Accessibility · Computer Vision",
    stage: "Research Thread",
    abstract:
      "Lessons from developing Aarambh Gaze: balancing cursor stabilization, intentional dwell thresholds, and fatigue reduction for hands-free navigation.",
  },
];
