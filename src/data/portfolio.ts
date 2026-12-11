export type ProjectCategory = "All" | "AI & ML" | "Web & Apps" | "Open Source & Bots";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  team?: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  graduated: string;
  honors?: string[];
  coursework: string[];
}

export interface AwardItem {
  title: string;
  placement: string;
  accent: "gold" | "blue" | "orange";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  demoGif?: string;
  url: string;
  urlLabel: string;
  tags: string[];
  featured?: boolean;
}

export interface HobbyTabItem {
  name: string;
  emoji: string;
  vibe: string;
  detail: string;
}

export interface TravelSpot {
  city: string;
  country: string;
  flag: string;
  dish: string;
  note: string;
}

export const PROFILE = {
  name: "Henry Woo",
  firstName: "Henry",
  role: "Software Engineer",
  team: "AI Overviews",
  company: "Google",
  location: "Chicago, IL",
  timezone: "America/Chicago",
  subheadline:
    "Chicago-based Software Engineer working on AI Overviews at Google and UIUC CS alum. Off the clock, I design functional 3D prints in Fusion 360, play piano and violin, and chase rallies on the court.",
  email: "henrycwoo@gmail.com",
  photo: "/images/profile.jpg",
  social: {
    github: "https://github.com/HenryCWoo",
    linkedin: "https://www.linkedin.com/in/henrycwoo/",
  },
  aboutParagraphs: [
    "I love to tinker, build, and learn. Currently, I'm a Chicago-based Software Engineer working on AI Overviews at Google—bringing together systems engineering and applied AI at scale. These days, I do most of my development with Gemini.",
    "Outside of software, I love designing fun and functionally useful 3D prints in Fusion 360, from custom organizers and desk gadgets to practical parts and gifts.",
    "When I step away from the screen, you'll find me on the pickleball, badminton, golf, or volleyball courts, playing piano and violin, dancing, hosting poker and board game nights, catching concerts and festivals, or planning my next trip to Korea and Japan.",
  ],
  quickFacts: [
    "Building AI Overviews @ Google ✨",
    "Designing 3D prints in Fusion 360 🛠️",
    "Playing piano & violin 🎹🎻",
    "Down for pickleball or badminton 🏓🏸",
    "Planning my next Korea & Japan trip 🇰🇷🇯🇵",
    "Poker, board games & live festivals 🎶",
  ],
};

export const SPORTS: HobbyTabItem[] = [
  {
    name: "Pickleball",
    emoji: "🏓",
    vibe: "Fast hands & kitchen battles",
    detail: "One of my favorite ways to spend an afternoon—great rallies, strategy, and crew energy.",
  },
  {
    name: "Badminton",
    emoji: "🏸",
    vibe: "Crisp drops & quick footwork",
    detail: "High-speed rallies, sharp reflexes, and competitive doubles sessions.",
  },
  {
    name: "Golf",
    emoji: "⛳",
    vibe: "Always dialing in the swing",
    detail: "A lifelong tinkering project—just with irons, wedges, and sunny Chicago fairways.",
  },
  {
    name: "Volleyball",
    emoji: "🏐",
    vibe: "Team rhythm & lakefront games",
    detail: "Hard to beat competitive rallies and Chicago summer volleyball by Lake Michigan.",
  },
];

export const TRAVEL_SPOTS: TravelSpot[] = [
  {
    city: "Seoul",
    country: "South Korea",
    flag: "🇰🇷",
    dish: "KBBQ & Night Market Eats",
    note: "Sizzling galbi, cafe hopping, late-night energy, and incredible food on every block.",
  },
  {
    city: "Tokyo",
    country: "Japan",
    flag: "🇯🇵",
    dish: "Ramen, Sushi & Konbini Runs",
    note: "Counter-seat ramen, endless neighborhoods to wander, and unmatched attention to craft.",
  },
  {
    city: "Kyoto",
    country: "Japan",
    flag: "🇯🇵",
    dish: "Matcha & Kaiseki",
    note: "Temples, quiet side streets, and traditional cuisine steeped in centuries of history.",
  },
  {
    city: "Osaka",
    country: "Japan",
    flag: "🇯🇵",
    dish: "Takoyaki & Okonomiyaki",
    note: "Japan's kitchen—street food heaven with unbeatable evening vibes.",
  },
  {
    city: "Niigata",
    country: "Japan",
    flag: "🇯🇵",
    dish: "Koshihikari Rice & Sake",
    note: "Famous for some of Japan's best rice and sake, with mountains and coastline all around.",
  },
];

export const GAMING_INTERESTS: HobbyTabItem[] = [
  {
    name: "Board Games",
    emoji: "🎲",
    vibe: "Strategy & table talk",
    detail: "Always down for deep strategy games, social deduction, and competitive game nights with friends.",
  },
  {
    name: "Poker",
    emoji: "♠️",
    vibe: "Expected value & reads",
    detail: "Nothing like a good home game—balancing probability, table dynamics, and patience.",
  },
  {
    name: "Video Games",
    emoji: "🎮",
    vibe: "Gaming online with friends",
    detail: "Still love hopping online with friends. Fun fact: I was once a Top 500 Overwatch player back in the day.",
  },
];

export const ARTS_CULTURE: HobbyTabItem[] = [
  {
    name: "Piano & Violin",
    emoji: "🎻",
    vibe: "Classical & modern melodies",
    detail: "Playing both piano and violin is my favorite creative outlet outside of engineering.",
  },
  {
    name: "Dancing",
    emoji: "🕺",
    vibe: "Rhythm & movement",
    detail: "Love learning choreography, moving to good music, and bringing energy to the floor.",
  },
  {
    name: "Concerts & Festivals",
    emoji: "🎶",
    vibe: "Live sets & big sound",
    detail: "Always looking forward to the next live show, festival weekend, and discovering new artists.",
  },
];

export const SKILL_GROUPS = [
  {
    label: "Core Systems",
    skills: ["Go", "Java", "Kotlin", "Python", "C/C++"],
  },
  {
    label: "AI & Data",
    skills: ["Gemini", "AI Overviews", "PyTorch", "TensorFlow", "Computer Vision", "NumPy", "Pandas"],
  },
  {
    label: "Web & Mobile",
    skills: ["React", "TypeScript", "JavaScript", "React Native", "Flask", "HTML & CSS"],
  },
  {
    label: "Maker & Tools",
    skills: ["Fusion 360", "CAD", "3D Printing", "Git", "Elasticsearch"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "google",
    company: "Google",
    role: "Software Engineer — AI Overviews",
    team: "AI Overviews",
    period: "Feb 2025 — Present",
    location: "Chicago, IL",
    current: true,
    summary:
      "Building AI Overviews and AI-powered Search result pages used by people around the world.",
    highlights: [
      "Working on AI Overviews and AI Search Result Pages at Google.",
      "Developing reliable, high-scale backend systems and services primarily in Go and Java.",
      "Collaborating across engineering and product teams to ship high-quality AI-powered Search features.",
    ],
    stack: ["AI Overviews", "Go", "Java"],
  },
  {
    id: "google-secops",
    company: "Google",
    role: "Software Engineer — Google Security Operations",
    period: "Mar 2022 — Feb 2025",
    location: "Chicago, IL",
    summary:
      "Engineered features and infrastructure for Google Security Operations, Google Cloud's security analytics platform.",
    highlights: [
      "Built backend services and tooling for Google Security Operations in Go and Java.",
      "Worked on scalable, reliable systems that help security teams detect, investigate, and respond to threats.",
    ],
    stack: ["Go", "Java", "Security"],
  },
  {
    id: "sandia",
    company: "Sandia National Laboratories",
    role: "Software Engineer Intern",
    period: "May — Aug 2020",
    location: "Champaign, IL",
    summary:
      "Built Python desktop tooling and interactive utilities to support engineering workflows.",
    highlights: [
      "Developed Python-based GUI applications with Tkinter to streamline internal analysis workflows.",
      "Focused on usability, clean modular Python code, and rapid iteration with researchers.",
    ],
    stack: ["Python", "Tkinter"],
  },
  {
    id: "uiuc-gta",
    company: "University of Illinois at Urbana-Champaign",
    role: "Graduate Teaching Assistant",
    period: "Jan — May 2020",
    location: "Urbana-Champaign, IL",
    summary:
      "Mentored undergraduate computer science students across systems and object-oriented programming coursework.",
    highlights: [
      "Led office hours, debugging sessions, and code reviews in Java and C++.",
      "Helped students strengthen algorithmic problem-solving and software fundamentals.",
    ],
    stack: ["Java", "C++"],
  },
  {
    id: "ccc",
    company: "CCC Intelligent Solutions",
    role: "Data Science Intern",
    period: "May — Aug 2019",
    location: "Chicago, IL",
    summary:
      "Applied deep learning models and interactive visualizations to automotive and insurance data.",
    highlights: [
      "Trained and evaluated deep learning experiments using Python and TensorFlow.",
      "Built interactive data exploration dashboards and plots with Plotly.",
    ],
    stack: ["Python", "TensorFlow", "Plotly"],
  },
  {
    id: "trustwave",
    company: "Trustwave",
    role: "Software Engineer Intern",
    period: "Aug — Dec 2018",
    location: "Chicago, IL",
    summary:
      "Full-stack engineering across web dashboards, microservices, search indexing, and API management.",
    highlights: [
      "Developed full-stack features using React and Java Spring Boot.",
      "Integrated Elasticsearch queries and API gateway routing via Apigee.",
    ],
    stack: ["React", "Java Spring Boot", "Elasticsearch", "Apigee"],
  },
  {
    id: "pico",
    company: "Pico",
    role: "Software Engineer Intern",
    period: "May — Aug 2018",
    location: "Chicago, IL",
    summary:
      "Built Python automation and data tooling for low-latency financial market infrastructure.",
    highlights: [
      "Developed Python scripts and utilities to support engineering and operational workflows.",
    ],
    stack: ["Python"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "uiuc-mcs",
    school: "University of Illinois at Urbana-Champaign",
    degree: "Master of Computer Science",
    graduated: "December 2020",
    coursework: [
      "Computer Vision",
      "Deep Learning",
      "Machine Learning",
      "Meta-Learning",
      "Signal Processing",
    ],
  },
  {
    id: "uiuc-bs",
    school: "University of Illinois at Urbana-Champaign",
    degree: "B.S. in Computer Science with Honors · Minor in Electrical Engineering",
    graduated: "December 2019",
    honors: [
      "Dean's List",
      "James Scholar",
      "Great Lakes STEM Scholar for Computer Science",
    ],
    coursework: [
      "Data Structures",
      "Algorithms & Models of Computation",
      "Systems Programming",
      "UI/UX",
      "Applied Machine Learning",
      "Artificial Intelligence",
      "Linear Algebra",
      "Statistics",
      "Data Mining",
      "Virtual Reality",
    ],
  },
];

export const AWARDS: AwardItem[] = [
  {
    title: "Jane Street Electronic Trading Competition",
    placement: "1st Place",
    accent: "gold",
  },
  {
    title: "UIUC MechMania AI Hackathon",
    placement: "Finalist",
    accent: "blue",
  },
  {
    title: "Syngenta Innovation Collaboration",
    placement: "3rd Place",
    accent: "orange",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "hutaobot",
    title: "HuTaoBot",
    category: "Open Source & Bots",
    year: "2021",
    shortDesc:
      "Discord-verified, Top.gg-listed gacha rolling simulator bot inspired by Genshin Impact.",
    fullDesc:
      "Built and scaled a Discord-verified and Top.gg-listed rolling simulator bot inspired by Genshin Impact (miHoYo). Designed faithful pity/banner mechanics, interactive embeds, and responsive command handling for active Discord communities.",
    image: "/images/portfolio/hutaobot.jpg",
    url: "https://top.gg/bot/795437634922348574",
    urlLabel: "View on Top.gg",
    tags: ["Python", "Discord Bot", "Simulation"],
    featured: true,
  },
  {
    id: "lol-stats",
    title: "League of Legends Champion Stats",
    category: "Web & Apps",
    year: "2020",
    shortDesc:
      "Full-stack interactive champion statistics and data visualization web app.",
    fullDesc:
      "Data visualizations and interactive statistics explorer for League of Legends champions. Built end-to-end with a React + Material-UI frontend, Flask REST API, Redis Queue background workers, and MongoDB persistence.",
    image: "/images/portfolio/lolstats-poster.png",
    demoGif: "/images/portfolio/lolstats.gif",
    url: "https://github.com/HenryCWoo/LoLChampionStats",
    urlLabel: "View on GitHub",
    tags: ["React", "Flask", "MongoDB", "Redis", "Data Visualization"],
    featured: true,
  },
  {
    id: "increm-cgan",
    title: "Incremental Learning CGAN",
    category: "AI & ML",
    year: "2020",
    shortDesc:
      "Research reimplementation exploring continual learning with Conditional GANs.",
    fullDesc:
      "Collaborated with a PhD researcher to reimplement and experiment with \"Incremental Learning Using Conditional Adversarial Networks\" (Xiang et al.). Explored architectural variants, hyperparameter tuning, and visual diagnostics to study catastrophic forgetting.",
    image: "/images/portfolio/increm_cgan.png",
    url: "https://github.com/HenryCWoo/gan_incremental",
    urlLabel: "View on GitHub",
    tags: ["PyTorch", "Python", "GANs", "Deep Learning"],
    featured: true,
  },
  {
    id: "opico-emoji",
    title: "Opico Emoji Keyboard",
    category: "Open Source & Bots",
    year: "2020",
    shortDesc:
      "Open-source contribution adding fuzzy search and expanded emoji vocabulary.",
    fullDesc:
      "Contributed to the open-source React Native emoji picker (`react-native-emoji-input`), significantly improving emoji discoverability through fuzzy matching and an expanded keyword vocabulary.",
    image: "/images/portfolio/opico-poster.png",
    demoGif: "/images/portfolio/opico.gif",
    url: "https://github.com/sskhandek/react-native-emoji-input",
    urlLabel: "View Repository",
    tags: ["React Native", "JavaScript", "Open Source", "Fuzzy Search"],
    featured: true,
  },
  {
    id: "github-app",
    title: "GitHub Mobile Client",
    category: "Web & Apps",
    year: "2019",
    shortDesc:
      "React Native mobile app for browsing GitHub with 2FA support and clean UI.",
    fullDesc:
      "Cross-platform React Native mobile application for navigating repositories, profiles, and activity on GitHub. Features full two-factor authentication (2FA) support and a strong focus on modern mobile aesthetics.",
    image: "/images/portfolio/githubapp-poster.png",
    demoGif: "/images/portfolio/githubapp.gif",
    url: "https://github.com/HenryCWoo/GitHub-App-with-React-Native",
    urlLabel: "View on GitHub",
    tags: ["React Native", "JavaScript", "GitHub API", "2FA"],
  },
  {
    id: "pix2pix",
    title: "pix2pix in PyTorch",
    category: "AI & ML",
    year: "2020",
    shortDesc:
      "Clean PyTorch reimplementation of paired image-to-image translation (cGAN).",
    fullDesc:
      "From-scratch PyTorch implementation of the classic pix2pix Conditional GAN architecture for paired image-to-image translation, developed as a Computer Vision term project at UIUC.",
    image: "/images/portfolio/pix2pix.jpg",
    url: "https://github.com/HenryCWoo/pix2pix_pytorch",
    urlLabel: "View on GitHub",
    tags: ["PyTorch", "Computer Vision", "GANs"],
  },
  {
    id: "cyclegan",
    title: "CycleGAN Reimplementation",
    category: "AI & ML",
    year: "2020",
    shortDesc:
      "Unpaired image-to-image translation using cycle-consistent adversarial networks.",
    fullDesc:
      "Team reimplementation of the CycleGAN architecture for unpaired domain translation with cycle-consistency loss, built as a Deep Learning term project at UIUC.",
    image: "/images/portfolio/cyclegan.jpg",
    url: "https://github.com/bqia0/CycleGAN",
    urlLabel: "View on GitHub",
    tags: ["PyTorch", "Computer Vision", "Deep Learning"],
  },
  {
    id: "audio-digits",
    title: "Audio Digit Classification",
    category: "AI & ML",
    year: "2020",
    shortDesc:
      "Spoken-digit audio classification converting waveforms to spectrograms for CNNs.",
    fullDesc:
      "Classified human-spoken digits by transforming raw audio signals into time-frequency spectrograms and training convolutional neural networks. Built for UIUC's Machine Learning for Signal Processing course.",
    image: "/images/portfolio/audio_digits.png",
    url: "https://github.com/leejwook96/CS598Final",
    urlLabel: "View on GitHub",
    tags: ["Python", "CNN", "Signal Processing", "Deep Learning"],
  },
  {
    id: "wells-fargo",
    title: "Wells Fargo Analytics Challenge",
    category: "AI & ML",
    year: "2020",
    shortDesc:
      "Deep learning modeling pipeline built for the 2020 Campus Analytics Challenge.",
    fullDesc:
      "Designed feature preprocessing and deep learning models on a structured challenge dataset for the Wells Fargo Campus Analytics Challenge 2020, optimizing for strong predictive accuracy.",
    image: "/images/portfolio/wellsfargo.png",
    url: "https://github.com/HenryCWoo/WellsFargoChallenge2020",
    urlLabel: "View on GitHub",
    tags: ["Python", "Deep Learning", "Pandas", "NumPy"],
  },
  {
    id: "uiuc-kaggle",
    title: "UIUC Deep Learning Kaggle",
    category: "AI & ML",
    year: "2020",
    shortDesc:
      "Competitive ML solutions and shared notes from UIUC's CS498DL Kaggle challenges.",
    fullDesc:
      "Competed across UIUC's CS498 Deep Learning Kaggle in-class competitions while actively sharing model insights, augmentation tricks, and evaluation ideas with classmates.",
    image: "/images/portfolio/kaggle.png",
    url: "https://www.kaggle.com/henrycwoo/competitions?tab=inclass",
    urlLabel: "View on Kaggle",
    tags: ["PyTorch", "Kaggle", "Deep Learning"],
  },
  {
    id: "personal-site",
    title: "Personal Portfolio Website",
    category: "Web & Apps",
    year: "2026",
    shortDesc:
      "This interactive bento portfolio built with React, TypeScript, Tailwind CSS & Framer Motion.",
    fullDesc:
      "My personal corner of the web—featuring a light/dark Chicago skyline hero, interactive Fusion 360 & hobby bento cards, expandable experience timeline, project modals, and a ⌘K command palette.",
    image: "/images/chicago_skyline.png",
    url: "https://github.com/HenryCWoo/henrycwoo.github.io",
    urlLabel: "View Source",
    tags: ["React", "TypeScript", "HTML & CSS"],
  },
];
