# Ticketing System Simulation (Queue)

## Objective
Simulate a service center ticketing system where customers take a number and wait in a queue to be served.

## Clarifying Questions (Interview-style)
1. Should tickets always be served strictly FIFO? (Assumed yes)
2. If the queue is empty, should "serve" return null or throw? (Assumed return null)
3. What should happen if the requested number of tickets is 0? (Assumed generate none)
4. Should ticket numbers always start at 1 and increment? (Assumed yes for simulation)

## How It Works
- Ticket class: includes number + timestamp
- Queue: implemented with head/tail indexes for O(1) enqueue/dequeue
- Simulation:
  - Ticket generation uses random arrival intervals
  - Ticket processing uses random service times
  - Phases can be separated (generate first, then serve)

## Run
```bash
npm install
npm start
