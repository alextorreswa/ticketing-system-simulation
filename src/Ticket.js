export default class Ticket {
  constructor(number, timestamp = new Date()) {
    if (!Number.isInteger(number) || number < 1) {
      throw new Error("Ticket number must be a positive integer.");
    }
    this.number = number;
    this.timestamp = timestamp;
  }

  toString() {
    return `Ticket #${this.number} @ ${this.timestamp.toISOString()}`;
  }
}
