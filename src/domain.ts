
export interface RecordItem {
  [key: string]: string | number | boolean;
}

export class DistributedCacheTuner {
  constructor(private readonly items: RecordItem[]) {}

  list(): RecordItem[] {
    return [...this.items];
  }

  score(item: RecordItem): number {
    let score = 0;
    for (const value of Object.values(item)) {
      if (typeof value === "number") score += value;
      if (typeof value === "boolean") score += value ? 0 : 20;
    }
    return score;
  }

  priorities(): Array<RecordItem & { priority: "low" | "medium" | "high" }> {
    return this.items.map((item) => {
      const score = this.score(item);
      const priority = score >= 100 ? "high" : score >= 20 ? "medium" : "low";
      return { ...item, priority };
    });
  }
}

export const seedData: RecordItem[] = [
  {
    "nodeId": "cache-a",
    "hitRate": 0.97,
    "memoryPct": 81,
    "status": "healthy"
  },
  {
    "nodeId": "cache-b",
    "hitRate": 0.74,
    "memoryPct": 93,
    "status": "rebalance"
  },
  {
    "nodeId": "cache-c",
    "hitRate": 0.88,
    "memoryPct": 70,
    "status": "healthy"
  }
];
