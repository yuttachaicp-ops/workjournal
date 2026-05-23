import { Entry, EntryInput } from "./types";

const BASE = "/api/entries";

export async function fetchEntries(params?: {
  date?: string;
  category?: string;
  status?: string;
}): Promise<Entry[]> {
  const url = new URL(BASE, window.location.origin);
  if (params?.date) url.searchParams.set("date", params.date);
  if (params?.category) url.searchParams.set("category", params.category);
  if (params?.status) url.searchParams.set("status", params.status);
  const res = await fetch(url.toString());
  return res.json();
}

export async function createEntry(data: EntryInput): Promise<Entry> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateEntry(id: number, data: Partial<EntryInput>): Promise<Entry> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteEntry(id: number): Promise<void> {
  await fetch(`${BASE}/${id}`, { method: "DELETE" });
}
