export const sectionIds = ["top", "projects", "stream", "offclock", "about"] as const;
export type SectionId = (typeof sectionIds)[number];
