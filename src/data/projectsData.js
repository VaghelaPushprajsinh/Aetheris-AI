export const projectsData = [
  {
    id: "01",
    title: "Hospital Management System",
    subtitle: "Robust patient & clinical records management built with low-level memory control",
    category: "Systems & C Programming",
    tech: ["C Programming", "File I/O", "Dynamic Memory", "Data Structures"],
    summary: "A high-performance command-line application built in C designed to streamline patient admission, doctor scheduling, ward allocation, and billing calculations with persistent file-based data structures.",
    description: "Developed to demonstrate strong low-level programming fundamentals and data persistence in C. The system incorporates custom record indexing, dynamic memory allocation with pointers, input validation, and structured file operations for patient records, appointment scheduling, and automated billing generation.",
    features: [
      "Patient Record Management (Registration, medical history, discharge logs)",
      "Doctor & Staff Directory with specialty-based lookup and duty shifts",
      "Ward & Room Allocation tracking with occupancy status management",
      "Automated Fee Calculation & structured receipt generation",
      "Persistent Binary / Text File Storage with error-handled stream reading"
    ],
    github: null,
    live: null,
    badgeColor: "from-blue-500/20 to-blue-600/10 text-blue-400 border-blue-500/30",
    accent: "#087CFF"
  },
  {
    id: "02",
    title: "Contact Management System",
    subtitle: "Modular address directory engineered with clean OOP principles",
    category: "Object-Oriented Programming",
    tech: ["C++", "OOP Principles", "File Streams", "Search Algorithms"],
    summary: "An object-oriented contact management solution offering rapid search, categorized directory management, duplicate elimination, and serialized file persistence.",
    description: "Built using modern Object-Oriented Programming concepts in C++, this application models individual contacts, business entities, and communication records using encapsulation, inheritance, and polymorphism. It provides fast string matching, phone number normalization, and data export/import capabilities.",
    features: [
      "Encapsulated Contact Classes with custom getters, setters, and validation",
      "Fast Multi-Attribute Search (Name, phone number, email, category tag)",
      "Categorization & Tagging (Personal, Professional, Emergency, Favorite)",
      "File Serialization for persistent disk storage across program sessions",
      "Clean CLI Interface with sorted alphanumeric listing"
    ],
    github: null,
    live: null,
    badgeColor: "from-cyan-500/20 to-cyan-600/10 text-cyan-400 border-cyan-500/30",
    accent: "#00C8FF"
  },
  {
    id: "03",
    title: "Student Management System",
    subtitle: "Comprehensive academic administration & grading suite",
    category: "Object-Oriented Programming",
    tech: ["C++ / Python", "OOP", "Data Persistence", "Record Processing"],
    summary: "An end-to-end student administration platform handling enrollment, attendance metrics, course registrations, semester grade calculations, and transcript generation.",
    description: "Engineered to solve administrative bottlenecks in academic tracking. The system models students, courses, faculty, and academic terms through structured object hierarchies. It features GPA/CGPA computation algorithms, attendance thresholds tracking, and automated performance reports.",
    features: [
      "Student Enrollment & Profile Lifecycle management",
      "Course & Semester Credit Mapping with prerequisite checks",
      "Automated GPA / CGPA & Grade Distribution calculation engine",
      "Attendance Percentage Monitor with shortage alerts",
      "Formatted Report Card & Transcript export generation"
    ],
    github: null,
    live: null,
    badgeColor: "from-indigo-500/20 to-indigo-600/10 text-indigo-400 border-indigo-500/30",
    accent: "#145DFF"
  },
  {
    id: "04",
    title: "Vendor Bridge",
    subtitle: "B2B procurement & local vendor discovery marketplace concept",
    category: "Technology / Product",
    tech: ["Product Design", "Web Architecture", "Database Design", "Full Stack"],
    summary: "A digital marketplace and procurement platform engineered to connect local suppliers and small businesses with institutional and enterprise buyers seamlessly.",
    description: "Vendor Bridge addresses supply chain fragmentation by providing a structured portal for vendor onboarding, verified catalog publishing, quote requests (RFQs), and order milestones tracking. Designed with product scalability, clean database relations, and intuitive user workflows.",
    features: [
      "Supplier Onboarding & Verified Business Profile Badging",
      "Product & Service Catalog with real-time inventory quotes",
      "RFQ (Request for Quotation) & Direct Negotiation workflow",
      "Order Milestone & Delivery Confirmation Tracking",
      "Modern Responsive Dashboard for both buyers and suppliers"
    ],
    github: "https://github.com/aadhya999/vendorbridge-hackathon-pamr",
    live: null,
    badgeColor: "from-amber-500/20 to-amber-600/10 text-gold-accent border-gold-accent/30",
    accent: "#FFC928"
  },
  {
    id: "05",
    title: "Jarvis",
    subtitle: "Voice & command automation assistant for intelligent system interaction",
    category: "Technology / AI Concept",
    tech: ["Python", "AI / NLP Concept", "Speech Recognition", "Automation"],
    summary: "An intelligent context-aware personal automation assistant capable of executing system-level operations, scheduling reminders, voice commands, and information retrieval.",
    description: "Inspired by modern AI agent architectures, Jarvis serves as an autonomous desktop companion. It parses spoken or typed natural language commands to control local apps, query web data, set timers, take notes, and automate repetitive developer workflows.",
    features: [
      "Natural Voice & Typed Command Parsing with speech synthesis output",
      "System Automation (Application launcher, volume, brightness, screenshots)",
      "Real-time Web Search & Instant Knowledge Extraction",
      "Task Scheduling, reminder alerts, and daily routine briefings",
      "Modular Plugin Architecture for adding custom command scripts"
    ],
    github: "https://github.com/VaghelaPushprajsinh/jarvis",
    live: null,
    badgeColor: "from-blue-400/20 to-indigo-500/10 text-blue-300 border-blue-400/30",
    accent: "#087CFF"
  },
  {
    id: "06",
    title: "Smart Classroom & Timetable Scheduler",
    subtitle: "Constraint-satisfaction scheduling engine for academic institutions",
    category: "Smart Solution / System",
    tech: ["Algorithms", "Constraint Solving", "Data Modeling", "UI Dashboard"],
    summary: "An intelligent timetable generation and classroom allocation system that resolves multi-variable scheduling conflicts for faculty, batches, and room capacities.",
    description: "Timetable scheduling in large academic institutions is a combinatorial optimization challenge. This smart system models hard constraints (no faculty double-booking, room capacity limits, fixed lab hours) and soft constraints (preferred time slots, balanced daily workload) to produce conflict-free schedules automatically.",
    features: [
      "Constraint-Based Conflict Resolution Algorithm",
      "Faculty Availability & Workload Balancer",
      "Classroom & Specialized Lab Capacity Allocation matrix",
      "Interactive Matrix View with manual drag-and-drop override checks",
      "Export to PDF, CSV, and digital calendar sync format"
    ],
    github: null,
    live: null,
    badgeColor: "from-emerald-500/20 to-teal-600/10 text-emerald-400 border-emerald-500/30",
    accent: "#10B981"
  }
];
