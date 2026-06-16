import {
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Compass,
  Cpu,
  Gem,
  Layers3,
  Orbit,
  RadioTower,
  Sparkles,
  Workflow,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    icon: Sparkles,
    title: "Brand Systems",
    eyebrow: "01",
    description:
      "Premium identity systems, art direction, and launch narratives built for category-defining companies.",
  },
  {
    icon: Cpu,
    title: "Digital Products",
    eyebrow: "02",
    description:
      "High-performance web apps, SaaS interfaces, portals, and design systems engineered with cinematic polish.",
  },
  {
    icon: Orbit,
    title: "Immersive Web",
    eyebrow: "03",
    description:
      "Three.js experiences, animated campaigns, spatial interfaces, and interactive product storytelling.",
  },
  {
    icon: BrainCircuit,
    title: "AI Experiences",
    eyebrow: "04",
    description:
      "AI-native workflows, personalization engines, and conversational product layers with human-centered control.",
  },
  {
    icon: Workflow,
    title: "Growth Platforms",
    eyebrow: "05",
    description:
      "Conversion systems, analytics-ready funnels, and content platforms tuned for speed, clarity, and scale.",
  },
  {
    icon: Gem,
    title: "Creative Direction",
    eyebrow: "06",
    description:
      "Launch films, motion languages, campaign worlds, and brand moments that feel unmistakably alive.",
  },
];

export const portfolio = [
  {
    title: "AstraBank OS",
    category: "Fintech Platform",
    description:
      "A high-trust banking interface with intelligent command surfaces, privacy-first dashboards, and luminous motion.",
    metric: "+42% activation",
    tone: "from-[#7c3cff] via-[#2f8cff] to-[#30f2ff]",
  },
  {
    title: "LumenAI Studio",
    category: "AI Creation Suite",
    description:
      "A generative media workspace where product logic, model controls, and cinematic previews move as one system.",
    metric: "3.8x faster workflows",
    tone: "from-[#ff4fd8] via-[#9c5cff] to-[#39f6ff]",
  },
  {
    title: "VectorGrid",
    category: "B2B SaaS",
    description:
      "A dense operational cockpit for logistics teams, redesigned around live data, crisp hierarchy, and motion cues.",
    metric: "-31% task time",
    tone: "from-[#28d7ff] via-[#5765ff] to-[#b448ff]",
  },
  {
    title: "Nocturne Labs",
    category: "Web3 Identity",
    description:
      "A protocol site with abstract 3D art, proof-driven storytelling, and a brand system built for developer trust.",
    metric: "$18M seed launch",
    tone: "from-[#8d5cff] via-[#2dd4bf] to-[#f6f7ff]",
  },
];

export const processSteps = [
  {
    icon: Compass,
    title: "Signal Mapping",
    description:
      "We define the sharpest market position, audience motives, product truths, and interaction principles.",
  },
  {
    icon: Layers3,
    title: "Experience Architecture",
    description:
      "We prototype flows, visual systems, content models, and motion behaviors until the product feels inevitable.",
  },
  {
    icon: Boxes,
    title: "Production Forge",
    description:
      "Design and engineering move together through crisp sprints, code reviews, polish passes, and performance checks.",
  },
  {
    icon: RadioTower,
    title: "Launch Orbit",
    description:
      "We ship with analytics, campaign assets, QA coverage, and a roadmap for the next growth wave.",
  },
];

export const stats = [
  { value: 92, suffix: "%", label: "average lift in perceived quality" },
  { value: 38, suffix: "+", label: "premium digital launches" },
  { value: 4.9, suffix: "/5", label: "client partner rating" },
  { value: 11, suffix: " countries", label: "markets launched into" },
];

export const testimonials = [
  {
    quote:
      "NovaForge gave our platform the gravity of a luxury brand and the usability of a serious product. The launch felt electric.",
    name: "Mira Chen",
    role: "CEO, LumenAI Studio",
  },
  {
    quote:
      "They move with rare taste. Every animation had a reason, every screen felt considered, and engineering never lost momentum.",
    name: "Daniel Reyes",
    role: "VP Product, AstraBank",
  },
  {
    quote:
      "The team translated a complex technical story into a visual language investors understood in seconds.",
    name: "Sofia Laurent",
    role: "Founder, Nocturne Labs",
  },
];

export const contactOptions = [
  "Product design",
  "Brand system",
  "Immersive website",
  "AI experience",
  "Launch campaign",
];

export const footerLinks = [
  { label: "Start a Project", href: "/contact", icon: ArrowUpRight },
  { label: "Explore Work", href: "/portfolio", icon: ArrowUpRight },
];
