export type ServiceIcon = "layout" | "database" | "layers";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  highlights: string[];
  previewImage: string;
}
