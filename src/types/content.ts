export type ServiceIcon = "layout" | "database" | "layers";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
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
