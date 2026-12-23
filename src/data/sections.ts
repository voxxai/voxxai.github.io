export const sectionIds = ["top", "projects", "infra", "about"] as const;
export type SectionId = (typeof sectionIds)[number];
