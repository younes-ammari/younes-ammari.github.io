export type Skill = {
  name: string;
  type: "technical" | "clinical" | "soft";
};

export type Certificate = Skill & { provider?: string };

export type Award = {
  name: string;
  level: "national" | "international";
};

export type Experience = {
  id: string;
  title: string;
  company?: string;
  place?: string;
  /** YYYY-MM */
  startDate: string;
  /** Leave out for a current position ("Present") */
  endDate?: string;
  /** HTML made from the Markdown body, as for every description */
  description?: string;
};

export type Education = {
  id: string;
  degree: string;
  university?: string;
  place?: string;
  startDate: string;
  endDate?: string;
  description?: string;
};

type Category = "web" | "mobile" | "desktop" | "other";

export type Project = {
  id: string;
  title: string;
  description?: string;
  demoLink?: string;
  repositoryLink?: string;
  category?: Category;
  image?: string;
};

export type Product = {
  id: string;
  title: string;
  description?: string;
  link?: string;
  category?: Category;
  image?: string;
};

export type Post = {
  id: string;
  title: string;
  description?: string;
  publishedDate: string;
  image?: string;
};

export type Profile = {
  "full-name": string;
  title: string;
  email?: string;
  phone?: string;
  location?: string;
  bio?: string;
  cv?: string;
};

export type Link = {
  calendly?: string;
  github?: string;
  linkedin?: string;
  X?: string;
};

export type Content = {
  profile: Profile;
  links: Link;
  tools: string[];
  awards: Award[];
  skills: Skill[];
  certificates: Certificate[];
  experiences: Experience[];
  educations: Education[];
  projects: Project[];
  products: Product[];
  posts: Post[];
};
