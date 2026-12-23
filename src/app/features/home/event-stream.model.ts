import { computed, signal } from '@angular/core';
import { ShapeName } from '../../shared/shapes';

export interface StreamEvent {
  id: number;
  key: ShapeName;
}
export interface Lane {
  events: StreamEvent[];
  read: number;
  paused: boolean;
}

/** The event's key picks the partition, as Kafka's default partitioner does. */
export const PARTITION: Record<ShapeName, number> = { flower: 0, sun: 1, clover: 2, pebble: 0 };

/**
 * A tiny model of a Kafka topic: three partitions, each with one consumer.
 * Same key, same partition, so events with one key are always read in order.
 */
export class EventTopic {
  private nextId = 0;
  private readonly state = signal<Lane[]>(
    [0, 1, 2].map(() => ({ events: [], read: 0, paused: false })),
  );
  readonly lanes = this.state.asReadonly();
  /** True while some running consumer has something to read. */
  readonly busy = computed(() =>
    this.state().some((lane) => !lane.paused && lane.events.length > 0),
  );

  publish(...keys: ShapeName[]) {
    const events = keys.map((key) => ({ id: this.nextId++, key }));
    this.state.update((lanes) =>
      lanes.map((lane, partition) => {
        const mine = events.filter((event) => PARTITION[event.key] === partition);
        return mine.length ? { ...lane, events: [...lane.events, ...mine] } : lane;
      }),
    );
  }

  /** Every running consumer reads one event, oldest first. */
  consume() {
    this.state.update((lanes) =>
      lanes.map((lane) =>
        lane.paused || !lane.events.length
          ? lane
          : { ...lane, events: lane.events.slice(1), read: lane.read + 1 },
      ),
    );
  }

  toggle(partition: number) {
    this.state.update((lanes) =>
      lanes.map((lane, i) => (i === partition ? { ...lane, paused: !lane.paused } : lane)),
    );
  }
}
