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