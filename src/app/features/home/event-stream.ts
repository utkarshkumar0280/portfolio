import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Icon } from '../../shared/icon';
import { ShapeName, shapePath } from '../../shared/shapes';
import { EventTopic, PARTITION } from './event-stream.model';

const SHAPES: ShapeName[] = ['flower', 'sun', 'clover', 'pebble'];

/** The hero's working picture: publish events and watch consumers read them. */
@Component({
  selector: 'app-event-stream',
  imports: [Icon, MatButton, MatIconButton],
  template: `
    <h2>Press a shape to publish an event</h2>
    <div class="keys">
      @for (shape of shapes; track shape) {
        <button
          type="button"
          class="key"
          [attr.aria-label]="'Publish a ' + shape + ' event'"
          (click)="publish(shape)"
        >
          <svg viewBox="-1.05 -1.05 2.1 2.1" aria-hidden="true">
            <path [attr.d]="paths[shape]" [attr.class]="shape" />
          </svg>
        </button>
      }
      <button matButton="outlined" type="button" class="burst" (click)="burst()">Send 12</button>
    </div>
    <ul>
      @for (lane of topic.lanes(); track $index) {
        <li [class.paused]="lane.paused">
          <p class="meta">
            <span>Partition {{ $index }}</span>
            <span>{{ lane.events.length }} waiting, {{ lane.read }} read</span>
          </p>
          <div class="track" aria-hidden="true">
            @for (event of lane.events.slice(0, 14); track event.id) {
              <svg
                class="event"
                viewBox="-1.05 -1.05 2.1 2.1"
                [style.--i]="$index"
                animate.enter="arrive"
                animate.leave="leave"
              >
                <path [attr.d]="paths[event.key]" [attr.class]="event.key" />
              </svg>
            }
          </div>
          <button
            matIconButton
            type="button"
            [attr.aria-label]="
              (lane.paused ? 'Resume' : 'Pause') + ' the consumer of partition ' + $index
            "
            (click)="topic.toggle($index)"
          >
            <app-icon [name]="lane.paused ? 'play' : 'pause'" />
          </button>
        </li>
      }
    </ul>
    <p class="hint">
      Pause a consumer and keep sending. Its events wait in order, the other lanes carry on, and
      nothing is lost.
    </p>
    <p class="visually-hidden" aria-live="polite">{{ said() }}</p>
  `,
  styles: `
    :host {
      display: block;
      padding: clamp(1.1rem, 2.4vw, 1.75rem);
      border-radius: 32px;
      background: var(--on-field);
      color: #fff;
    }
    h2 {
      font-size: 1.25rem;
      line-height: 1.25;
      letter-spacing: 0;
    }
    .keys {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
      margin-block: 0.9rem 1rem;
    }
    .key {
      width: 3.5rem;
      height: 3.5rem;
      padding: 0.35rem;
      border: 0;
      border-radius: 18px;
      background: rgb(255 255 255 / 0.12);
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .key:hover {
      background: rgb(255 255 255 / 0.24);
    }
    .key svg {
      display: block;
      transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1);
    }
    .key:hover svg {
      transform: rotate(30deg);
    }
    .key:active svg {
      transform: scale(0.8);
    }
    .burst {
      margin-left: auto;
      --mat-button-outlined-container-height: 3rem;
      --mat-button-outlined-label-text-color: #fff;
      --mat-button-outlined-outline-color: rgb(255 255 255 / 0.6);
      --mat-button-outlined-state-layer-color: #fff;
    }
    path.flower {
      fill: var(--field);
    }
    path.sun {
      fill: var(--mat-sys-tertiary-fixed-dim);
    }
    path.clover {
      fill: #fff;
    }
    path.pebble {
      fill: var(--pop);
    }
    ul {
      display: grid;
      gap: 0.6rem;
    }
    li {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      column-gap: 0.5rem;
      align-items: center;
    }
    .meta {
      grid-column: 1 / -1;
      display: flex;
      justify-content: space-between;
      max-width: none;
      font-size: 0.9375rem;
      line-height: 1.5;
      font-variant-numeric: tabular-nums;
    }
    .track {
      position: relative;
      height: 3rem;
      border-radius: 99px;
      background: rgb(255 255 255 / 0.12);
      overflow: hidden;
    }
    .paused .track {
      background: repeating-linear-gradient(
        -45deg,
        rgb(255 255 255 / 0.2) 0 8px,
        rgb(255 255 255 / 0.08) 8px 16px
      );
    }
    .event {
      position: absolute;
      right: 0.4rem;
      top: 0.35rem;
      width: 2.3rem;
      height: 2.3rem;
      transform: translateX(calc(var(--i) * -2.7rem));
      transition: transform 0.45s cubic-bezier(0.3, 1.3, 0.5, 1);
    }
    .arrive {
      animation: arrive 0.5s cubic-bezier(0.2, 0.8, 0.3, 1);
    }
    .leave {
      animation: leave 0.3s ease-in forwards;
    }
    @keyframes arrive {
      from {
        opacity: 0;
        transform: translateX(calc(var(--i) * -2.7rem - 9rem)) rotate(-160deg);
      }
    }
    @keyframes leave {
      to {
        opacity: 0;
        transform: translateX(3rem) scale(0.4);
      }
    }
    li button {
      --mat-icon-button-icon-color: #fff;
      --mat-icon-button-state-layer-color: #fff;
    }
    .hint {
      margin-top: 1rem;
      font-size: 0.9375rem;
      line-height: 1.5;
    }
    :focus-visible {
      outline-color: #fff;
    }
  `,
})
export class EventStream {
  protected readonly shapes = SHAPES;
  protected readonly paths = Object.fromEntries(SHAPES.map((s) => [s, shapePath(s)])) as Record<
    ShapeName,
    string
  >;
  protected readonly topic = new EventTopic();
  protected readonly said = signal('');

  constructor() {
    // A few events are already waiting, so the picture reads at first sight.
    this.topic.publish('flower', 'sun', 'clover', 'pebble', 'clover', 'flower', 'sun', 'clover');

    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    // The timer exists only while there is something to read, then stops.
    effect((onCleanup) => {
      if (!this.topic.busy()) return;
      const timer = setInterval(() => this.topic.consume(), 1200);
      onCleanup(() => clearInterval(timer));
    });
  }

  protected publish(shape: ShapeName) {
    this.topic.publish(shape);
    this.said.set(`Published a ${shape} event to partition ${PARTITION[shape]}.`);
  }

  protected burst() {
    this.topic.publish(...Array.from({ length: 12 }, (_, i) => SHAPES[i % SHAPES.length]));
    this.said.set('Published 12 events across the three partitions.');
  }
}
