export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  /** Satu-dua kalimat untuk halaman depan */
  summary: string;
  description: string;
  category: string;
  year: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  coverImage: string;
  images?: string[];
  featured: boolean;
  /** Komposisi di halaman depan. Kosong berarti masuk daftar "More projects" */
  scene?: "tilt" | "fan" | "open";
  /** Warna latar saat project ini di tengah layar */
  tint?: string;
  caseStudy: CaseStudy;
}

export interface CaseStudy {
  problem: string;
  solution: string;
  myRole: string;
  technologies: {
    category: string;
    items: string[];
  }[];
  architecture?: {
    summary: string;
    components: {
      layer: string;
      name: string;
      description: string;
    }[];
  };
  agenticWorkflow?: {
    title: string;
    description: string;
    steps: {
      label: string;
      detail: string;
    }[];
  };
  keyFeatures: {
    title: string;
    description: string;
  }[];
  technicalDecisions: {
    decision: string;
    reason: string;
  }[];
  outcome: string;
  researchOrConference?: {
    title: string;
    venue: string;
    summary: string;
  };
}

export interface Experience {
  id: string;
  period: string;
  company: string;
  role: string;
  location: string;
  employmentType: string;
  description: string;
  highlights: string[];
  technologies: string[];
  logo?: string;
  /** Warna kartu, diambil dari warna logo perusahaan */
  tint?: string;
  /** Logo berbentuk lingkaran penuh, tidak perlu jarak dari tepi kotaknya */
  logoFill?: boolean;
  /** Studi kasus yang dikerjakan di sini */
  projectSlug?: string;
}

export interface GithubRepo {
  name: string;
  description: string;
  language: string;
  url: string;
  pushedAt?: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: number; // 0 (none) to 4 (highest)
  weekday: number; // 0 (Sunday) to 6 (Saturday)
}

export interface ContributionWeek {
  days: (ContributionDay | null)[];
}

export interface GithubCalendar {
  totalContributions: number;
  weeks: ContributionWeek[];
}

export interface GithubData {
  username: string;
  profileUrl: string;
  totalContributions: number;
  featuredRepos: GithubRepo[];
  contributionCalendar: GithubCalendar;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  shortBio: string;
  location: string;
  timezone: string;
  email: string;
  availability: string;
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    email: string;
  };
}
