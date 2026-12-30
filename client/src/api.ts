export type Order = {
  reference: string; customerName: string; service: string; stage: string;
  due: string; flag: string; neededBy: string | null;
  holdReason: string | null; possibleDuplicate: boolean;
  rank: number;
};
export type Entry = { id: number; change: string; changedBy: string; changedAt: string };

export async function api(url: string, body?: object) {
  const res = await fetch(url, body && {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export const label = (s: string) => s.replaceAll("_", " ");