export const sectionIds = ["top", "projects", "stream", "offclock", "about", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];
