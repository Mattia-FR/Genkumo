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
  subtitle: string;
  description: string;
  stack: string[];
  previewLabel: string;
  previewBg: string;
  previewColor: string;
}
