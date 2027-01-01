export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
  icon?: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface BlogItem {
  title: string;
  date: string;
  image: string;
}

export const navLinks: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/#blogs" },
];

export const statsData: StatItem[] = [
  { value: "28k", label: "Completed Projects" },
  { value: "24k", label: "Happy Clients" },
  { value: "47+", label: "Active Engineers" },
  { value: "56k", label: "Tons of Asphalt" },
];

export const servicesData: ServiceItem[] = [
  {
    title: "Paving & Laying",
    description: "Smooth highway and urban road paving with modern machinery.",
    image: "/service-thumb-1.png",
    icon: "/icon-1.png",
  },
  {
    title: "Road Grading",
    description: "Precision leveling and base preparation for long-lasting routes.",
    image: "/service-thumb-2.png",
    icon: "/icon-2.png",
  },
  {
    title: "Commercial Surfaces",
    description: "Heavy-duty parking lots, industrial lanes, and access roads.",
    image: "/service-thumb-3.png",
    icon: "/icon-3.png",
  },
];

export const projectsData: ProjectItem[] = [
  {
    title: "Mountain Bypass",
    category: "Highway",
    image: "/projects/project-1.png",
  },
  {
    title: "Valley Corridor",
    category: "Infrastructure",
    image: "/projects/project-2.png",
  },
  {
    title: "Metro Link Road",
    category: "Urban",
    image: "/projects/project-3.png",
  },
];

export const processSteps: ProcessStep[] = [
  { step: "01", title: "Planning & Survey" },
  { step: "02", title: "Material Prep" },
  { step: "03", title: "Road Construction" },
  { step: "04", title: "Quality & Support" },
];

export const teamData: TeamMember[] = [
  {
    name: "David Miller",
    role: "Lead Civil Engineer",
    image: "/team/team1.png",
  },
  {
    name: "Sarah Jenkins",
    role: "Site Supervisor",
    image: "/team/team2.png",
  },
  {
    name: "Carlos Rivera",
    role: "Fleet Manager",
    image: "/team/team3.png",
  },
  {
    name: "Hannah Brooks",
    role: "Safety Director",
    image: "/team/team4.png",
  },
];

export const blogsData: BlogItem[] = [
  {
    title: "How Modern Rollers Speed Up Highway Work",
    date: "Dec 2026",
    image: "/thumb.png",
  },
  {
    title: "Eco-Friendly Asphalt Mixes for City Streets",
    date: "Nov 2026",
    image: "/thumb-2.png",
  },
  {
    title: "Night Shift Safety Tips for Road Crews",
    date: "Oct 2026",
    image: "/thumb-3.png",
  },
];