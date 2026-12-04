export const profile = {
  name: "Sophal Taingchhay",
  firstName: "Sophal",
  role: "Mobile Developer",
  location: "Phnom Penh, Cambodia",
  email: "sophaltangchhay@gmail.com",
  github: "https://github.com/taingchhay",
  status: "Open to a four-month internship",
  headline: "I build mobile apps that feel gentle on the surface and hold up underneath.",
  now: "Car-Shop App: Flutter, Node.js and PostgreSQL",
  vision:
    "I want to build software people in Cambodia can rely on: simple on the surface, correct underneath, and made by teams that teach each other along the way.",
  intro:
    "Fourth-year Software Engineering student at CADT. I build mobile and full-stack apps with Flutter, React, Node.js and PostgreSQL, and I care about the details users never see, like a reservation that can never be booked twice.",
  about: [
    "I'm a fourth-year Software Engineering student at the Cambodia Academy of Digital Technology. I've shipped screens in Flutter, built a shop-and-dashboard web app in React, and I'm now designing a full-stack car dealership system with a REST API and PostgreSQL.",
    "I'm looking for a four-month internship where I can contribute to real software or research work while sharpening my engineering skills. I learn tools quickly, research before I build, and work well in a team.",
  ],
  values: [
    { title: "Correctness", text: "Data integrity first: transactions, validation, no double bookings." },
    { title: "Clarity", text: "Clean interfaces and readable code that a teammate can pick up." },
    { title: "Curiosity", text: "I research, read the docs, and learn new tools fast." },
  ],
  strengths: [
    "Problem solving",
    "Communication",
    "Teamwork",
    "Patience and empathy",
    "Research",
    "Learning new tools quickly",
  ],
  languages: [
    { name: "Khmer", level: "Native" },
    { name: "English", level: "Intermediate" },
  ],
} as const;

// Paste the live Flowershop URL here. While it is empty the project shows "Link coming soon" instead of a button.
export const shopUrl: string = "";

export const navLinks = [
  { label: "Home", href: "#top", icon: "home" },
  { label: "About", href: "#about", icon: "about" },
  { label: "Work", href: "#work", icon: "work" },
  { label: "Journey", href: "#journey", icon: "journey" },
  { label: "Contact", href: "#contact", icon: "contact" },
] as const;

export const skills = [
  { group: "Mobile", items: ["Flutter", "Dart"] },
  { group: "Web", items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { group: "Programming", items: ["C", "C++"] },
  { group: "Tools", items: ["GitHub"] },
] as const;

export const timeline = [
  {
    kind: "Work",
    title: "Mobile Developer Intern",
    org: "BongKert Solutions · CINEMATE App",
    period: "Apr 2026 – Jul 2026",
    points: [
      "Built user interfaces and features for the CINEMATE mobile app using Flutter and Dart.",
      "Integrated REST APIs into a clean, user-friendly mobile UI.",
      "Worked inside an existing project architecture and collaborated with the development team.",
    ],
  },
  {
    kind: "Education",
    title: "Bachelor of Computer Science, Software Engineering",
    org: "Cambodia Academy of Digital Technology (CADT)",
    period: "Feb 2024 – Present",
    points: [],
  },
  {
    kind: "Education",
    title: "Online English course",
    org: "Southeast Asia Language School",
    period: "Oct 2024 – Dec 2024",
    points: [],
  },
] as const;

export const projects = [
  {
    title: "Car-Shop App",
    context: "School project",
    role: "Full-stack mobile developer",
    period: "Nov 2026 – Present",
    stack: ["Flutter", "Dart", "Node.js", "Express", "PostgreSQL"],
    points: [
      "Building a full-stack car dealership app with a REST API and a PostgreSQL database.",
      "Implemented safe car reservations using database transactions to prevent double booking.",
    ],
    screen: "car",
    link: null,
  },
  {
    title: "DasTern Mobile App",
    context: "Capstone project",
    role: "Mobile developer",
    period: "Jan 2025 – Mar 2025",
    stack: ["Flutter", "Dart"],
    points: ["Developed app screens with a focus on a clear, high-quality UX."],
    screen: "dastern",
    link: null,
  },
  {
    title: "Flowershop Management Web",
    context: "School project",
    role: "Front-end web developer",
    period: "Aug 2024 – Sep 2024",
    stack: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    points: [
      "Built the shop, cart, checkout, order and shipping-address pages.",
      "Built an admin dashboard for managing flowers and orders.",
    ],
    screen: "shop",
    link: shopUrl,
  },
] as const;

export const research = {
  title: "Artificial Intelligence in Education: Impacts on University Students and Learning Systems",
  role: "Co-author · Final course project, CADT",
  period: "Apr – Jun 2025",
  text: "Reviewed AI applications in higher education, covering benefits, challenges and ethical concerns, and co-wrote a research paper from the literature review. Unpublished final course project.",
} as const;

export const volunteering = [
  {
    title: "Khoding Hero 2024",
    place: "Pouk District, Siem Reap",
    period: "Aug – Sep 2024",
    text: "Taught students basic ICT and Scratch programming, and managed the classroom.",
  },
  {
    title: "Digital Government Forum",
    place: "Koh Pich, Phnom Penh",
    period: "Dec 2025",
    text: "Worked the front desk, giving event information to visitors.",
  },
] as const;
