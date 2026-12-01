export type Social = {
  slug: string;
  order: number;
  label: string;
  icon: string;
  url: string;
};

export type EducationItem = {
  slug: string;
  category: string;
  order: number;
  title: string;
  institution: string;
  period?: string;
  note?: string;
  file?: string;
};

export type About = {
  slug: string;
  order: number;
  name: string;
  headline: string;
  photo: string;
  bio: string[];
  facts: { label: string; value: string }[];
};

export type Interest = {
  slug: string;
  order: number;
  label: string;
  icon: string;
  description: string;
};