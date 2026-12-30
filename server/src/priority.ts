type Item = {
  reference: string; stage: string; due: string;
  neededBy: string | null; receivedOn: string;
};

const deadline = (o: Item) =>
  o.neededBy && o.neededBy < o.due ? o.neededBy : o.due;

export function topTen(orders: Item[]): string[] {
  return orders
    .filter((o) => o.stage !== "DELIVERED")
    .sort((a, b) =>
      deadline(a).localeCompare(deadline(b)) ||
      Number(b.stage === "ISSUED") - Number(a.stage === "ISSUED") ||
      a.receivedOn.localeCompare(b.receivedOn))
    .slice(0, 10)
    .map((o) => o.reference);
}

