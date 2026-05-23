export interface Entry {
  id: number;
  title: string;
  category: string;
  date: string;
  timeStart?: string | null;
  timeEnd?: string | null;
  desc?: string | null;
  progress: number;
  createdAt: string;
  updatedAt: string;
}

export type EntryInput = Omit<Entry, "id" | "createdAt" | "updatedAt">;

export const CATEGORIES = [
  "Development",
  "Design",
  "Meeting",
  "Review",
  "Testing",
  "Documentation",
  "Other",
] as const;
