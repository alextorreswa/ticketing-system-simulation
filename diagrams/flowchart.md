# Ticketing System Simulation Flowchart

Start
  |
  v
Initialize Queue
  |
  v
Generate Tickets Phase (loop count times)
  - wait random arrival delay
  - create Ticket(number, timestamp)
  - enqueue Ticket
  |
  v
Process Tickets Phase (while queue not empty)
  - dequeue Ticket
  - wait random service delay
  - print "served" Ticket
  |
  v
End
