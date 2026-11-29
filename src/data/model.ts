interface HistoryEntry {
  title: string
  period: string
  description: string
}

export interface Member {
  id: string
  slug: string
  name: string
  role: string
  bio: string
  skills: string[]
  experience: HistoryEntry[]
  education: HistoryEntry[]
  links: { label: string; url: string }[]
  avatar?: string
  pdfUrl?: string
}
