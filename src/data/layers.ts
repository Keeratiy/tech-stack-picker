import type { LayerId } from "../types/catalog";

export interface Layer {
  id: LayerId;
  name: string;
  description: string;
  color: string;
}

/** Ordered top to bottom: what people touch first, what holds it up last. */
export const layers: Layer[] = [
  {
    id: "interface",
    name: "Interface",
    description: "What people see and touch.",
    color: "var(--color-layer-interface)",
  },
  {
    id: "client",
    name: "Client logic",
    description: "State, data fetching, and forms inside the app.",
    color: "var(--color-layer-client)",
  },
  {
    id: "server",
    name: "Server",
    description: "The code that answers requests and runs jobs.",
    color: "var(--color-layer-server)",
  },
  {
    id: "data",
    name: "Data",
    description: "Where information is stored, cached, and searched.",
    color: "var(--color-layer-data)",
  },
  {
    id: "ai",
    name: "AI",
    description: "Models, and the tools for building with them.",
    color: "var(--color-layer-ai)",
  },
  {
    id: "services",
    name: "Services",
    description: "Hosted products you plug in instead of building.",
    color: "var(--color-layer-services)",
  },
  {
    id: "infrastructure",
    name: "Infrastructure",
    description: "Where it runs, how it ships, and how you watch it.",
    color: "var(--color-layer-infrastructure)",
  },
  {
    id: "workflow",
    name: "Workflow",
    description: "The tools your team uses to build and check the work.",
    color: "var(--color-layer-workflow)",
  },
];
