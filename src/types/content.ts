export type ServiceIcon = "page" | "layout" | "database" | "layers";

export interface Service {
  id: string;
  title: string;
  pricePrefix?: string;
  price: string;
  idealFor: string;
  criteria: [string, string, string];
  audience: string;
  includesLabel: string;
  includes: string[];
  excludes?: string[];
  note?: string;
  icon: ServiceIcon;
}

export interface ServiceConditions {
  title: string;
  items: string[];
}

export interface ProjectDescriptionLink {
  href: string;
  label: string;
}

export interface ProjectDescriptionSection {
  label: string;
  text: string;
  link?: ProjectDescriptionLink;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: ProjectDescriptionSection[];
  stack: string[];
  highlights: string[];
  previewImage: string;
}

export interface MethodStep {
  id: string;
  title: string;
  description: string;
}
