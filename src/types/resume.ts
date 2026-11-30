export type Resume = {
  slug: string;
  name: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  pdfUrl: string;
  summary: string;
  skills: { label: string; items: string }[];
  experience: {
    title: string;
    company: string;
    location?: string;
    period: string;
    description?: string;
    bullets: string[];
  }[];
  additional: string[];
  projects: { name: string; stack: string; url?: string; bullets: string[] }[];
  education: { title: string; school: string; period: string; note?: string }[];
  languages: string;
};