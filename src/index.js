import Queue from "./Queue.js";
import { generateTickets, processTickets } from "./simulator.js";

async function main() {
  const queue = new Queue();

  // Phase 1: generate tickets
  await generateTickets(queue, 5, { minArrivalMs: 50, maxArrivalMs: 150 });

  console.log("\n--- Processing Phase ---\n");

  // Phase 2: serve tickets
  await processTickets(queue, { minServiceMs: 100, maxServiceMs: 250 });

  console.log("\nDone.");
}

main().catch((err) => {
  console.error("Simulation error:", err.message);
  process.exit(1);
});
