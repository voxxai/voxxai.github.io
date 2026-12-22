export const sections = [
  { id: "top", label: "Voxxai" },
  { id: "work", label: "Work" },
  { id: "warframe", label: "Uriel" },
  { id: "jinx", label: "Jinx" },
  { id: "soundtrack", label: "Music" },
  { id: "about", label: "About" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const workFilters = ["all", "featured", "archive"] as const;
export type WorkFilter = (typeof workFilters)[number];

export function workFilterLabel(filter: WorkFilter): string {
  switch (filter) {
    case "all":
      return "All";
    case "featured":
      return "Featured";
    case "archive":
      return "Archive";
    default: {
      const exhaustive: never = filter;
      return exhaustive;
    }
  }
}
