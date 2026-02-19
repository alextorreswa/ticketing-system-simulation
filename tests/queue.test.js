import Queue from "../src/Queue.js";

test("enqueue and dequeue returns items in FIFO order (normal)", () => {
  const q = new Queue();
  q.enqueue(1);
  q.enqueue(2);
  q.enqueue(3);
  expect(q.dequeue()).toBe(1);
  expect(q.dequeue()).toBe(2);
  expect(q.dequeue()).toBe(3);
});

test("peek returns front without removing (normal)", () => {
  const q = new Queue();
  q.enqueue("A");
  q.enqueue("B");
  expect(q.peek()).toBe("A");
  expect(q.size()).toBe(2);
});

test("size updates correctly (normal)", () => {
  const q = new Queue();
  expect(q.size()).toBe(0);
  q.enqueue("X");
  expect(q.size()).toBe(1);
  q.dequeue();
  expect(q.size()).toBe(0);
});

test("dequeue on empty queue returns null (edge)", () => {
  const q = new Queue();
  expect(q.dequeue()).toBeNull();
});

test("peek on empty queue returns null (edge)", () => {
  const q = new Queue();
  expect(q.peek()).toBeNull();
});
