
import { DistributedCacheTuner, seedData } from "./domain.js";

const engine = new DistributedCacheTuner(seedData);
console.log(JSON.stringify(engine.priorities(), null, 2));
