import { EventTopic } from './event-stream.model';

describe('EventTopic', () => {
  it('sends the same key to the same partition and keeps its order', () => {
    const topic = new EventTopic();
    topic.publish('flower', 'pebble', 'flower', 'sun');
    expect(topic.lanes()[0].events.map((e) => e.key)).toEqual(['flower', 'pebble', 'flower']);
    topic.consume();
    expect(topic.lanes()[0].events.map((e) => e.key)).toEqual(['pebble', 'flower']);
  });

  it('keeps events waiting while a consumer is paused, and lets the others go on', () => {
    const topic = new EventTopic();
    topic.publish('sun', 'sun', 'clover');
    topic.toggle(1);
    topic.consume();
    expect(topic.lanes().map((l) => [l.events.length, l.read])).toEqual([
      [0, 0],
      [2, 0],
      [0, 1],
    ]);
    expect(topic.busy()).toBe(false);
    topic.toggle(1);
    expect(topic.busy()).toBe(true);
    topic.consume();
    topic.consume();
    expect(topic.lanes()[1].read).toBe(2);
  });
});
