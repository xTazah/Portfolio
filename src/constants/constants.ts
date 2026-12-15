import { beckhoff, hsbi, uniMuenster, berkeleyLogo, berkeleyDeepDriveLogo, dartzPreview, wwUtilityPreview, openLatexPreview, gaussianThesisPreview, driveWild3rPreview, stConcolicPreview, facturaPreview } from "../assets/assets";

const workExperience = [
  {
    title: "Application Engineering Intern (Incoming)",
    company_name: "Beckhoff Automation USA",
    type: "industry",
    icon: beckhoff,
    iconBg: "#EF0000",
    iconFill: true,
    date: "January 2027 - May 2027",
    status: "upcoming",
    points: [
      "Upcoming software/application engineering internship at Beckhoff Automation's Silicon Valley, USA office",
    ],
  },
  {
    title: "Graduate Student - Computer Science",
    company_name: "University of California, Berkeley",
    type: "education",
    icon: berkeleyLogo,
    iconBg: "#FDB515",
    iconFill: true,
    date: "August 2026 - December 2026",
    status: "current",
    points: [
      "Visiting graduate student in Computer Science",
      "Coursework: Dynamics and Control of Autonomous Flight (ME 236U), AI Safety and Alignment (CS 294-320), Implementation of Programming Languages (CS 264), and User Interface Design and Development (CS 260A)",
      "Wrote STConcolic as my CS 264 final project: a concolic tester that makes time symbolic to cover timer-dependent PLC programs",
    ],
    link: { label: "See the paper", href: "#Research" },
  },
  {
    title: "Student Researcher",
    company_name: "Berkeley DeepDrive",
    type: "research",
    icon: berkeleyDeepDriveLogo,
    iconBg: "white",
    date: "July 2026 - Present",
    status: "current",
    points: [
      "Co-first author of DriveWild3R, a feedforward model that turns multiple drives of the same road into one compact, traffic-free 3D Gaussian scene with controllable lighting in under 2 seconds",
      "Joint project with Mercedes-Benz Research & Development North America and Applied Intuition, working closely with Chensheng Peng",
      "Built DriveWild3R-Bench, a simulated benchmark with traffic-free ground truth under varied lighting and weather",
      "Kicked off the project remotely before relocating to Berkeley to continue the research in person",
      "Continuing the line of work with the group on follow-up research after the paper",
    ],
    link: { label: "See the paper", href: "#Research" },
  },
  {
    title: "Master of Science - Information Systems",
    company_name: "University of Münster",
    type: "education",
    icon: uniMuenster,
    iconBg: "#7ab51d",
    date: "October 2025 - October 2027",
    status: "current",
    points: [
      "Master's in Information Systems with a focus on Data Science",
      "Current GPA: 1,4 (US equivalent ~3.8)",
      "All courses taught in English",
      "Specializing in machine learning and data science research",
    ],
  },
  {
    title: "Software Engineer - Working Student",
    company_name: "Beckhoff Automation",
    type: "industry",
    icon: beckhoff,
    iconBg: "#EF0000",
    iconFill: true,
    date: "October 2025 - August 2026",
    points: [
      "Building TwinCAT CoAgent MCP servers that let engineering tools automate and communicate across the measurement suite",
      "Engineering the TwinCAT Global Watchlist, a real-time monitoring interface tracking hundreds of PLC variables synchronized at cycle time (down to 1 ms)",
      "Implemented snapshot capture/restore, bidirectional write-back to live PLC runtimes, and multi-format value rendering (hex, octal, binary, decimal)",
      "Built a Visual Studio service for PLC self-registration, letting users add any variable to the watchlist via a single right-click",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Beckhoff Automation",
    type: "industry",
    icon: beckhoff,
    iconBg: "#EF0000",
    iconFill: true,
    date: "February 2024 - September 2025",
    points: [
      "Built a generic, high-performance filtering framework in C# with a custom query language for tree views of hundreds of thousands of items (full PLC variable lists with deeply nested arrays and structs)",
      "Leveraged reflection, interop, and attribute-driven design for plug-and-play extensibility, with aggressive caching and constraint-based evaluation for millisecond-latency UI filtering",
      "Initiated development of the TwinCAT Global Watchlist for real-time PLC diagnostics and visualization",
    ],
  },
  {
    title: "Software Engineer - Dual Student",
    company_name: "Beckhoff Automation",
    type: "industry",
    icon: beckhoff,
    iconBg: "#EF0000",
    iconFill: true,
    date: "August 2020 - February 2024",
    points: [
      "Architected a synchronization framework unifying legacy visualization concepts with modern TwinCAT Analytics dashboards (bachelor thesis, grade 1,3)",
      "Developed Windows kernel-mode drivers in C++ and industrial IPC diagnostics pipelines (CPU temperature, disk usage, system health) via the Beckhoff MDP library and asynchronous TwinCAT ADS communication",
      "Designed automated User Management configuration generation for secure server-side data access in TwinCAT HMI",
    ],
  },
  {
    title: "Bachelor of Engineering - Computer Science",
    company_name: "Bielefeld University of Applied Sciences",
    type: "education",
    icon: hsbi,
    iconBg: "white",
    date: "August 2020 - February 2024",
    points: [
      "Dual study program in Computer Science in cooperation with Beckhoff Automation",
      "Bachelor of Engineering degree",
      "Overall grade: 1,8 (US GPA equivalent: ~3.5)",
      "Bachelor thesis grade: 1,3 (US GPA equivalent: ~3.8)",
    ],
  },
];

const research = [
  {
    title: "DriveWild3R: Feedforward Transient Removal and Compact Reconstruction of Multi-Traversal Driving Data",
    authors: [
      { name: "Finn Köhler", me: true, equal: true },
      { name: "Chensheng Peng", equal: true },
      { name: "Jerry Shang" },
      { name: "Aaditya Agnihotri" },
      { name: "Thomas Monninger" },
      { name: "Quentin Herau" },
      { name: "Masayoshi Tomizuka" },
      { name: "Wei Zhan" },
    ],
    venue: "arXiv preprint",
    year: "2026",
    affiliations: "UC Berkeley · Mercedes-Benz R&D North America · Applied Intuition",
    featured: true,
    summary:
      "Driving the same road several times gives far more viewpoints than a single pass, but existing feedforward Gaussian Splatting models either reproduce the traffic or bake it in as ghosts. DriveWild3R fuses multiple traversals into one shared, traffic-free scene with controllable lighting, using a transient mask head, entropy-aware Gaussian sampling, per-image lighting embeddings and a two-stage recurrent refiner.",
    highlights: [
      { value: "< 2 s", label: "per scene, vs. ~38 min per-scene optimization" },
      { value: "+3.9 dB", label: "PSNR on traffic regions over the best feedforward baseline" },
      { value: "4-16x", label: "fewer Gaussians (100k-400k instead of 1.6M)" },
    ],
    image: driveWild3rPreview,
    links: [
      { label: "Project page", href: "https://drivewild3r.github.io/", kind: "web" },
      { label: "arXiv", href: "https://arxiv.org/abs/2611.39071", kind: "paper" },
      { label: "Code", href: "https://github.com/DriveWild3R/DriveWild3R", kind: "code" },
    ],
  },
  {
    title: "Making Time Symbolic: Concolic Testing of Timer-Dependent PLC Programs",
    authors: [{ name: "Finn Köhler", me: true }],
    venue: "Technical report, UC Berkeley",
    year: "2026",
    affiliations: null,
    featured: false,
    summary:
      "Industrial control logic depends on time: an alarm after 30 seconds, a counter that wraps after weeks of uptime. Covering it needs tests lasting up to billions of scan cycles. STConcolic exploits that a PLC mostly waits: a waiting phase becomes a single run whose length is a solver variable, executed by an exact fast-forward. The same idea exposes floating-point totalizers that silently stop counting after days.",
    highlights: [
      { value: "89.6-95.2%", label: "mean branch coverage on 52 programs, vs. 62-83% for four baselines" },
      { value: "0.1 s", label: "to find bugs that need up to 50 days of uptime" },
      { value: "308 / 309", label: "generated tests agree with a real TwinCAT 3 runtime in every cycle" },
    ],
    image: stConcolicPreview,
    links: [{ label: "Paper", href: "/stconcolic.pdf", kind: "paper" }],
  },
  {
    title: "Pedestrian Reconstruction in Street Gaussians via Part-Based Rigid Decomposition",
    authors: [{ name: "Finn Köhler", me: true }],
    venue: "Seminar thesis, University of Münster",
    year: "2026",
    affiliations: null,
    featured: false,
    summary:
      "Street Gaussians models every moving object as one rigid body, which smears walking pedestrians. I split each pedestrian into 10 SMPL-driven rigid segments posed by forward kinematics with learnable per-instance pose residuals, with no skinning weights and no deformation network at render time. Built end to end as a new node type in DriveStudio and evaluated on the Waymo Open Dataset.",
    highlights: [
      { value: "+3.69 dB", label: "close-range human PSNR over the rigid baseline" },
    ],
    image: gaussianThesisPreview,
    links: [{ label: "Paper", href: "/pedestrian-streetgs.pdf", kind: "paper" }],
  },
];

const projects = [
  {
    name: "OpenLatex",
    description:
      "Locally-run LaTeX editor with live PDF preview, designed to work alongside VS Code so AI assistants can edit .tex files on disk while you write. Forked from open-prism; I stripped out the AI/IndexedDB/cloud layer and added a real filesystem backend with Chokidar watching and debounced disk writes, full Git integration (branch indicators, staging, commits, push/pull), a recursive file tree sidebar, and table-of-contents parsing with scroll sync.",
    tags: [
      {
        name: "next.js",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "codemirror",
        color: "green-text-gradient",
      },
      {
        name: "zustand",
        color: "green-text-gradient",
      },
      {
        name: "hono",
        color: "pink-text-gradient",
      },
      {
        name: "chokidar",
        color: "pink-text-gradient",
      },
    ],
    image: openLatexPreview,
    source_code_link: "https://github.com/xTazah/OpenLatex",
    live_link: null,
    pdf_link: null,
  },
  {
    name: "Dartz",
    description:
      "Multiplayer darts scorekeeping app for real-time 501 games. Create lobbies, invite remote or local players, and sync turns & scoring through a running C# game server via SignalR. Includes full rules logic, live match syncing, friends, player statistics, and match history.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "c#",
        color: "green-text-gradient",
      },
      {
        name: "signalr",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "postgresql",
        color: "pink-text-gradient",
      },
    ],
    image: dartzPreview,
    source_code_link: "https://github.com/xTazah/Dartz",
    live_link: "https://dartz.finn-koehler.com",
    pdf_link: null,
  },
  {
    name: "wwUtility",
    description:
      "Full-stack automation tool for WWU Münster. Scheduled sports course and library, intelligent seat reservations with features like rapid booking, priority-ordered seat preferences, and background task scheduling. The system solves captchas via OCR and uses university credentials for authentication.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "react",
        color: "green-text-gradient",
      },
      {
        name: "flask",
        color: "pink-text-gradient",
      },
    ],
    image: wwUtilityPreview,
    source_code_link: "https://github.com/xTazah/wwUtility",
    live_link: null,
    pdf_link: null,
  },
  {
    name: "Factura Automation",
    description:
      "Automates the digitization of handwritten invoices. A camera-style UI captures the invoice, SIFT feature matching against a blank template straightens it, a GPT vision model reads the handwriting into a structured schema, and the result is written to Google Sheets. Images are processed in a background queue, so capturing never blocks.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "openai",
        color: "green-text-gradient",
      },
      {
        name: "opencv",
        color: "pink-text-gradient",
      },
    ],
    image: facturaPreview,
    source_code_link: "https://github.com/xTazah/FacturaAutomation",
    live_link: null,
    pdf_link: null,
  }
];

export { workExperience, research, projects };
