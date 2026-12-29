export type LayerId =
  | "interface"
  | "client"
  | "server"
  | "data"
  | "ai"
  | "services"
  | "infrastructure"
  | "workflow";
export type SelectionMode = "single" | "multi";

export interface Technology {
  id: string;
  name: string;
  description: string;
  strengths: string[];
  /** simpleicons.org slug. Omit it when the brand has no icon there. */
  icon?: string;
  website: string;
}

export interface TechnologyCategory {
  id: string;
  layer: LayerId;
  name: string;
  description: string;
  mode: SelectionMode;
  technologies: Technology[];
}

export interface Catalog {
  categories: TechnologyCategory[];
}

export type SelectionState = Record<string, string[]>;

export interface SelectedCategory {
  category: TechnologyCategory;
  technologies: Technology[];
}
