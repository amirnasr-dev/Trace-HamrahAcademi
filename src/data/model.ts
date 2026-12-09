interface HistoryEntry {
  title: string;
  period: string;
  description: string;
}

export interface Member {
  id: string;
  slug: string;
  name: string;
  role: string;
  available: boolean;
  bio: string;
  skills: string[];
  experience: HistoryEntry[];
  education: HistoryEntry[];
  links: { label: string; url: string }[];
  isSample?: boolean;
  contactEmail?: string;
  contactPhone?: string;
  avatar?: string;
  pdfUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  tools: string[];
  tags: string[];
  lessons: string;
  makerIds: string[];
  cover: { src: string; alt: string } | null;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Post {
  slug: string;
  title: string;
  summary: string;
  body: string;
  authorId: string;
  publishedAt: string;
  tags: string[];
}
