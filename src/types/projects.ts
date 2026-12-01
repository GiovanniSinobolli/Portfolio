export type GalleryImage = { src: string; caption: string };

export type Project = {
  slug: string;
  order: number;
  name: string;
  icon: string;
  summary: string;
  status: 'live' | 'wip';
  projectUrl?: string;
  githubUrl?: string;
  about: string;
  stack: string[];
  gallery: GalleryImage[];
};