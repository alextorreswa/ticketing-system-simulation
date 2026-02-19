export default class Queue {
  constructor() {
    this._store = {};
    this._head = 0;
    this._tail = 0;
  }

  enqueue(item) {
    this._store[this._tail] = item;
    this._tail += 1;
  }

  dequeue() {
    if (this.isEmpty()) return null;
    const item = this._store[this._head];
    delete this._store[this._head];
    this._head += 1;
    return item;
  }

  peek() {
    return this.isEmpty() ? null : this._store[this._head];
  }

  size() {
    return this._tail - this._head;
  }

  isEmpty() {
    return this.size() === 0;
  }
}
