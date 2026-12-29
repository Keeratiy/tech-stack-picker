import { layers } from "../data/layers";
import type { SelectedCategory, Technology } from "../types/catalog";

export function iconUrl(icon: string): string {
  return `https://cdn.simpleicons.org/${icon}`;
}

function describeForMermaid(technology: Technology): string {
  const image = technology.icon
    ? `image URL ${iconUrl(technology.icon)}`
    : "no image, use a plain node";
  return `- ${technology.name}: ${image}. ${technology.description}`;
}

export function buildArchitecturePrompt(
  selectedCategories: SelectedCategory[],
): string {
  const lines = [
    "Generate a tech stack architecture diagram for the following application setup.",
    "",
  ];

  for (const layer of layers) {
    const groups = selectedCategories.filter(
      ({ category }) => category.layer === layer.id,
    );
    if (!groups.length) continue;

    lines.push(`## ${layer.name}`);
    for (const { category, technologies } of groups) {
      lines.push(`\n### ${category.name}`);
      for (const technology of technologies) {
        lines.push(`- **${technology.name}**: ${technology.description}`);
      }
    }
    lines.push("");
  }

  return lines.join("\n");
}

export function buildMermaidPrompt(
  selectedCategories: SelectedCategory[],
): string {
  const lines = [
    "Generate a Mermaid architecture flowchart for the following application stack.",
    "",
    "Requirements:",
    "- Output only valid Mermaid code inside a ```mermaid code block.",
    "- Use mermaid version 11 syntax.",
    "- Use architecture diagram style with flowchart LR.",
    "- Connect technologies in a logical request and data flow.",
    "- Use each provided image URL exactly and keep technology names readable.",
    "- Add a short edge label only when it clarifies the responsibility or connection.",
    "- Check syntax and ensure the Mermaid code is valid and renders correctly.",
    "",
    "Selected technologies:",
  ];

  for (const { category, technologies } of selectedCategories) {
    const layer = layers.find(({ id }) => id === category.layer);
    lines.push(`\n## ${layer?.name} / ${category.name}`);
    lines.push(...technologies.map(describeForMermaid));
  }

  return lines.join("\n");
}
