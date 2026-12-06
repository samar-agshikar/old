/* ==========================================================================
   VERIFIED PORTFOLIO DATA — ZERO FABRICATION
   ========================================================================== */

export const THE1_MODULES = [
  {
    id: "today",
    label: "Today",
    badge: "Daily Focus",
    subtitle: "Prioritised daily plan combining schedule blocks, due tasks, and quick focus actions.",
    type: "checklist",
    items: [
      { id: "t1", text: "Review Quadratic Functions notes before class", meta: "Mathematics", done: true },
      { id: "t2", text: "Complete spaced-repetition deck — Physics Waves", meta: "Revision", done: false },
      { id: "t3", text: "Draft German oral presentation outline", meta: "Languages", done: false }
    ]
  },
  {
    id: "notes",
    label: "Notes",
    badge: "Local-First",
    subtitle: "Structured subject notes stored locally for rapid offline review and revision extraction.",
    type: "notes",
    noteTitle: "Operating Systems — Process Scheduling Basics",
    noteBody: [
      "A scheduler allocates CPU time slices across runnable processes to balance responsiveness and throughput.",
      "Preemptive scheduling interrupts long-running tasks so interactive applications stay responsive.",
      "Linked modules: exported 3 flashcards to Revision and 1 summary deck to Presentations."
    ]
  },
  {
    id: "timetable",
    label: "Timetable",
    badge: "Schedule",
    subtitle: "Clean weekly timetable view with active day switching.",
    type: "timetable",
    days: {
      Monday: [
        { time: "08:30", subject: "Mathematics", room: "Core Block" },
        { time: "10:15", subject: "Science Lab", room: "Physics Wing" },
        { time: "13:30", subject: "German Language", room: "Humanities" }
      ],
      Wednesday: [
        { time: "08:30", subject: "Computer Science", room: "Tech Lab" },
        { time: "11:00", subject: "English Literature", room: "Studio 2" },
        { time: "14:15", subject: "Round Square Committee", room: "Commons" }
      ],
      Friday: [
        { time: "08:30", subject: "Mathematics Olympiad Prep", room: "Core Block" },
        { time: "10:45", subject: "Global Perspectives", room: "Seminar Hall" },
        { time: "13:45", subject: "Student Council Planning", room: "Activity Hub" }
      ]
    }
  },
  {
    id: "homework",
    label: "Homework",
    badge: "Tracker",
    subtitle: "Track assignments by subject and status without cluttered notification fatigue.",
    type: "checklist",
    items: [
      { id: "h1", text: "Algebra problem set — Chapter 6 exercises", meta: "Due Tomorrow", done: false },
      { id: "h2", text: "Science reflection log — Refraction experiment", meta: "Due Thursday", done: true },
      { id: "h3", text: "History primary source analysis", meta: "Due Friday", done: false }
    ]
  },
  {
    id: "library",
    label: "Study Library",
    badge: "Knowledge Hub",
    subtitle: "Organised repository for study guides, formula sheets, and reference packs.",
    type: "list",
    entries: [
      { title: "Mathematics — Geometry & Number Theory Guide", meta: "Study Guide · Offline Ready" },
      { title: "Physics — Kinematics & Optics Formula Sheet", meta: "Reference Pack · Offline Ready" },
      { title: "German — Core Grammar & Connectors", meta: "Bilingual Notes · EN / DE" }
    ]
  },
  {
    id: "revision",
    label: "Revision",
    badge: "Spaced Repetition",
    subtitle: "Active-recall flashcards scheduled using memory intervals rather than passive rereading.",
    type: "flashcard",
    cards: [
      {
        front: "Why does local-first architecture benefit a student workspace?",
        back: "Notes, timetables, and revision decks remain instant and accessible offline while reducing network latency."
      },
      {
        front: "What is the purpose of spaced repetition over cramming?",
        back: "Reviewing material just before the recall threshold strengthens long-term retention with less total study time."
      }
    ]
  },
  {
    id: "quizzes",
    label: "Quizzes",
    badge: "Self-Check",
    subtitle: "Interactive retrieval checks built directly from study topics.",
    type: "quiz",
    question: "Which scheduling property ensures a single long computation cannot freeze interactive input?",
    options: [
      { label: "Preemptive time-slicing", correct: true },
      { label: "Static batch queuing only", correct: false },
      { label: "Disabling hardware interrupts", correct: false },
      { label: "Removing virtual memory", correct: false }
    ]
  },
  {
    id: "ai-tutor",
    label: "AI Tutor",
    badge: "Guided Learning",
    subtitle: "Step-by-step conceptual guidance designed to explain reasoning instead of skipping straight to answers.",
    type: "tutor",
    prompts: [
      {
        prompt: "Break down quadratic factoring step-by-step",
        response: "Start by checking for a common factor, then find two integers whose product equals a·c and whose sum equals b before grouping terms."
      },
      {
        prompt: "Quiz me on Newton's Third Law with an everyday example",
        response: "When you push off a pool wall, your feet exert a force backward on the wall and the wall exerts an equal, opposite force propelling you forward."
      }
    ]
  },
  {
    id: "presentations",
    label: "Presentations",
    badge: "Slide Decks",
    subtitle: "Turn structured study notes into clean visual outlines for classroom talks and seminars.",
    type: "list",
    entries: [
      { title: "Slide 01 — Framing the Problem Clearly", meta: "Title & Thesis Layout" },
      { title: "Slide 02 — Core Architecture & Evidence", meta: "Visual Split Layout" },
      { title: "Slide 03 — Key Takeaways & Q&A Prompts", meta: "Summary Layout" }
    ]
  }
];

export const KERNIQ_STAGES = [
  {
    id: "idea",
    num: "01",
    name: "Idea",
    status: "active",
    statusLabel: "Active Architecture",
    headline: "From raw concept to structured technical specification",
    summary: "Clarify product goals, system boundaries, and core workflows before writing production code.",
    points: [
      "AI-assisted problem decomposition and scope framing",
      "Translating user needs into modular feature architecture",
      "Rapid prototyping mindset without losing structural discipline"
    ]
  },
  {
    id: "build",
    num: "02",
    name: "Build",
    status: "active",
    statusLabel: "Active Architecture",
    headline: "Cross-platform creation environment for builders",
    summary: "Focused developer workspace combining AI assistance with clean project workflows and gesture-aware HCI exploration.",
    points: [
      "Cross-platform desktop developer foundation",
      "Streamlined interface built to reduce context switching",
      "Emphasis on clear code structure and creator velocity"
    ]
  },
  {
    id: "test",
    num: "03",
    name: "Test",
    status: "active",
    statusLabel: "Active Architecture",
    headline: "Iterative verification before release",
    summary: "Validate edge cases, responsive layouts, and interaction reliability early in the creation loop.",
    points: [
      "Structured sanity checks across core user journeys",
      "Rapid iteration cycles between build and preview",
      "Catching regressions before publishing"
    ]
  },
  {
    id: "integrate",
    num: "04",
    name: "Integrate",
    status: "active",
    statusLabel: "Active Architecture",
    headline: "Connecting tools, APIs, and creator services",
    summary: "Bring modular components and external tooling together into one coherent launch pipeline.",
    points: [
      "Composable workflows across developer utilities",
      "Clean separation between core logic and integrations",
      "Designed to scale from solo student builds to larger software"
    ]
  },
  {
    id: "publish",
    num: "05",
    name: "Publish",
    status: "active",
    statusLabel: "Active Architecture",
    headline: "Shipping real software beyond local prototypes",
    summary: "Turn finished builds into live, shareable web and software releases.",
    points: [
      "Deployment-ready packaging and release discipline",
      "Bridging the gap between building and launching",
      "Live ecosystem hub at kerniq.the-1.app"
    ]
  },
  {
    id: "os-vision",
    num: "06",
    name: "OS Vision",
    status: "vision",
    statusLabel: "Long-Term Vision (In Exploration)",
    headline: "Personalised technology ecosystem & Linux OS direction",
    summary: "A long-term roadmap exploring how AI-assisted creation, gesture-based HCI, and operating-system design can converge into a deeply personal computing environment.",
    points: [
      "Explicitly a future direction — not presented as a completed OS",
      "Grounded in ongoing study of Linux OS architecture and HCI",
      "Guided by the KerniqOS ethos: Build beyond limits."
    ]
  }
];

/* ==========================================================================
   18-ITEM ACHIEVEMENT ARCHIVE MANIFEST (BATCH 1 + BATCH 2 COMBINED)
   Note: Entries marked needsVerification: true had visually distorted upload
   previews; no dates or issuing bodies were invented.
   ========================================================================== */
export const ACHIEVEMENTS = [
  {
    id: "ach-01",
    file: "Maths98%_2.png",
    title: "ASSET Mathematics — Gold Distinction (98th Percentile)",
    category: "academic",
    description: "Verified academic distinction in ASSET Mathematics (98th percentile).",
    alt: "ASSET Mathematics 98th percentile distinction record for Samar Agshikar",
    needsVerification: false
  },
  {
    id: "ach-02",
    file: "Asset-Certificate_2.jpeg",
    title: "ASSET Academic Distinction Certificate",
    category: "academic",
    description: "ASSET diagnostic assessment certificate. Confirm specific year and subject label on original file.",
    alt: "ASSET assessment distinction certificate for Samar Agshikar",
    needsVerification: true
  },
  {
    id: "ach-03",
    file: "Asset-Participation_2.jpeg",
    title: "ASSET Assessment Participation Certificate",
    category: "academic",
    description: "ASSET assessment participation documentation. Confirm exact assessment cycle on original file.",
    alt: "ASSET assessment participation certificate for Samar Agshikar",
    needsVerification: true
  },
  {
    id: "ach-04",
    file: "Science99%.png",
    title: "Science Score Record (99%)",
    category: "academic",
    description: "Science achievement record from Batch 2. Confirm exact assessment title and year.",
    alt: "Science 99 percent achievement record for Samar Agshikar",
    needsVerification: true
  },
  {
    id: "ach-05",
    file: "Social_Media-Certified.jpeg",
    title: "HubSpot Academy — Social Media Marketing Certification",
    category: "certification",
    description: "Verified certification in Social Media Marketing from HubSpot Academy.",
    alt: "HubSpot Academy Social Media Marketing Certificate awarded to Samar Agshikar",
    needsVerification: false
  },
  {
    id: "ach-06",
    file: "Round-Square.png",
    title: "Round Square Ambassador & Student Committee",
    category: "leadership",
    description: "Verified leadership role on the Round Square Ambassador & Student Committee (2026–2027).",
    alt: "Round Square Ambassador and Student Committee visual record for Samar Agshikar",
    needsVerification: false
  },
  {
    id: "ach-07",
    file: "RoundSquareBadge.jpg",
    title: "Round Square Ambassador Badge",
    category: "leadership",
    description: "Official badge documenting service with the Round Square Student Committee (2026–2027).",
    alt: "Photograph of Round Square Ambassador badge",
    needsVerification: false
  },
  {
    id: "ach-08",
    file: "Student Council.jpg",
    title: "Student Council & Culture and Events Team",
    category: "leadership",
    description: "Verified leadership role on the Student Council & Culture and Events Team (2026–2027).",
    alt: "Student Council and Culture and Events Team photograph",
    needsVerification: false
  },
  {
    id: "ach-09",
    file: "SCBadge.jpg",
    title: "Student Council Badge",
    category: "leadership",
    description: "Official Student Council badge for the 2026–2027 term.",
    alt: "Photograph of Student Council leadership badge",
    needsVerification: false
  },
  {
    id: "ach-10",
    file: "BadgingCeremony_2.jpg",
    title: "Investiture / Badging Ceremony",
    category: "leadership",
    description: "Leadership badging ceremony photograph. Confirm exact event date and caption.",
    alt: "Photograph from school badging ceremony",
    needsVerification: true
  },
  {
    id: "ach-11",
    file: "Robotics-Deputy.jpg",
    title: "Robotics Deputy Role",
    category: "leadership",
    description: "Robotics leadership record from Batch 2. Confirm exact club name and academic year.",
    alt: "Robotics Deputy recognition photograph",
    needsVerification: true
  },
  {
    id: "ach-12",
    file: "The-1_Pilot.png",
    title: "THE 1 — Product Pilot Milestone",
    category: "events",
    description: "Milestone record documenting early pilot testing for THE 1 student workspace.",
    alt: "THE 1 pilot milestone record",
    needsVerification: false
  },
  {
    id: "ach-13",
    file: "United-Nations_Certificate.jpeg",
    title: "United Nations Programme Certificate",
    category: "certification",
    description: "United Nations-related certificate from Batch 2. Confirm exact programme title and year.",
    alt: "United Nations programme certificate for Samar Agshikar",
    needsVerification: true
  },
  {
    id: "ach-14",
    file: "COP21_Symposium_2.jpeg",
    title: "COP21 Symposium Certificate",
    category: "events",
    description: "COP21 symposium participation/recognition document. Confirm exact host and date.",
    alt: "COP21 Symposium certificate for Samar Agshikar",
    needsVerification: true
  },
  {
    id: "ach-15",
    file: "Art_Battle-Certificate_2.jpeg",
    title: "Art Battle Certificate",
    category: "events",
    description: "Creative competition certificate. Confirm exact organiser and year on original file.",
    alt: "Art Battle certificate for Samar Agshikar",
    needsVerification: true
  },
  {
    id: "ach-16",
    file: "KNMA_2.jpg",
    title: "KNMA Event Record",
    category: "events",
    description: "Event photograph from Batch 1 (`KNMA_2.jpg`). Confirm exact title and date.",
    alt: "KNMA event photograph",
    needsVerification: true
  },
  {
    id: "ach-17",
    file: "End_of_G7_2.png",
    title: "End of Grade 7 Milestone",
    category: "academic",
    description: "Academic record from completion of Grade 7. Confirm exact distinction details.",
    alt: "End of Grade 7 academic milestone record",
    needsVerification: true
  },
  {
    id: "ach-18",
    file: "Appreciation Note_2.png",
    title: "Appreciation Note",
    category: "events",
    description: "Letter/note of appreciation from Batch 1. Confirm issuer and context.",
    alt: "Appreciation note awarded to Samar Agshikar",
    needsVerification: true
  }
];
