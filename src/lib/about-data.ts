// ABOUT PAGE DATA


export const bio = {
  headline: "Building AR, VR, and web experiences, one project at a time.",
  paragraphs: ["I know I can do it, I just have to panic first. Trust me it is part of the process.",],
};

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Freelance Developer (Intern)",
    org: "The Eye Wear Project",
    period: "June 2026 – November 2026",
    bullets: [
      "Built a web-based virtual try-on application for eyewear",
      "Modeled custom 3D glasses assets in Blender",
    ],
  },
  {
    role: "Freelance Developer (Intern)",
    org: "Shyara Tech Solution (OPC) Pvt. Ltd.",
    period: "June 2026 – September 2026",
    bullets: [
      "Built optimized multiplayer web games (Shadow Fight 2 and F1 Racing) with real-time state sync for 2–6 concurrent players",
      "Built customizable wedding templates in Figma, integrated for the web",
    ],
  },
];

export interface VolunteerEntry {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export const volunteer: VolunteerEntry[] = [
  {
    role: "Community Lead",
    org: "Developer Student Clubs — VR-AR-MR, Guna",
    period: "June 2024 – Present",
    bullets: ["Contributed as Secretary to leadership and club projects: VR Golf, AR Escape Room, AR Dart Shooter, AR Zombie Shooter, AR Dare Tiles"],
  },
  {
    role: "Community Lead",
    org: "Developer Student Clubs — Rospinot, ISF Guna",
    period: "June 2024 – Present",
    bullets: ["Built club projects with EV3, Arduino, and Raspberry Pi", "Hosted the CodeSrijan hackathon"],
  },
];

export const skills = {
  Languages: ["Python", "C", "C++", "C#", "SQL", "Java", "JavaScript"],
  "XR / Engines": ["Unity3D", "WebXR", "8th Wall", "XR Interaction Toolkit", "ARCore", "Vuforia", "Meta Quest (Oculus)"],
  "3D / CAD": ["Blender", "CAD", "3D Modeling", "Plugin Development", "3D Asset Optimization"],
  "XR Skills": ["Image / Plane Tracking", "Spatial Measurement", "VR Game Development", "Physics Simulation", "AR Navigation"],
  Tools: ["Docker", "Git", "MySQL", "Figma", "DaVinci Resolve", "After Effects"],
  Platforms: ["Linux", "Web", "Windows", "Arduino", "Raspberry Pi", "AWS"],
  "Soft Skills": ["Leadership", "Event Management", "Public Speaking", "Time Management"],
  "ML Frameworks": ["Scikit-learn", "TensorFlow"],
};

export const education: ExperienceEntry = {
  role: "B.Tech — Computer Science (AI & ML)",
  org: "Jaypee University of Engineering and Technology, M.P., India",
  period: "July 2024 – June 2028",
  bullets: [
    "GPA: 7.5/10",
    "Coursework: Advanced Programming (Python, Java, C, C++), Data Structures, Analysis of Algorithms, Artificial Intelligence, Machine Learning, Networking, Databases",
  ],
};

export const achievements = [
  "Won two hackathons in six days at JECRC University and Jaypee University — October 2026",
  "Selected for SIH 2025 Internal Round with DharohAR (Problem Statement 25052) — September 2025",
  "Won two national-level exhibitions with NCERT AR in Bhopal and Jabalpur",
];
