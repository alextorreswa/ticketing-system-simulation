import Queue from "../src/Queue.js";
import { generateTickets, processTickets } from "../src/simulator.js";

const noSleep = async () => {}; // removes timing delays for tests

test("generate then process serves tickets in order (normal)", async () => {
  const q = new Queue();

  await generateTickets(q, 3, { minArrivalMs: 1, maxArrivalMs: 1 }, noSleep);
  const served = await processTickets(q, { minServiceMs: 1, maxServiceMs: 1 }, noSleep);

  expect(served.map(t => t.number)).toEqual([1, 2, 3]);
});

test("generateTickets with count 0 produces no tickets (edge)", async () => {
  const q = new Queue();

  const tickets = await generateTickets(q, 0, undefined, noSleep);

  expect(tickets).toEqual([]);
  expect(q.size()).toBe(0);
});

test("generateTickets with negative count throws (edge)", async () => {
  const q = new Queue();
  await expect(generateTickets(q, -1, undefined, noSleep)).rejects.toThrow(
    "count must be an integer >= 0"
  );
});
