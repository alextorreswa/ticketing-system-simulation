import Ticket from "./Ticket.js";

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function generateTickets(
  queue,
  count,
  timing = { minArrivalMs: 50, maxArrivalMs: 200 },
  sleepFn = sleep
) {
  if (!Number.isInteger(count) || count < 0) {
    throw new Error("count must be an integer >= 0");
  }

  const tickets = [];
  for (let i = 1; i <= count; i += 1) {
    const delay = randomInt(timing.minArrivalMs, timing.maxArrivalMs);
    await sleepFn(delay);

    const t = new Ticket(i, new Date());
    queue.enqueue(t);
    tickets.push(t);
  }
  return tickets;
}

export async function processTickets(
  queue,
  timing = { minServiceMs: 100, maxServiceMs: 350 },
  sleepFn = sleep
) {
  const served = [];

  while (!queue.isEmpty()) {
    const ticket = queue.dequeue();
    const serviceMs = randomInt(timing.minServiceMs, timing.maxServiceMs);
    await sleepFn(serviceMs);
    served.push(ticket);
  }

  return served;
}
