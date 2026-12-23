import { Component, computed, input, linkedSignal } from '@angular/core';
import { DiagramNode } from '../../content/types';

/** An architecture diagram made of real buttons: press a box to read what it does. */
@Component({
  selector: 'app-diagram',
  template: `
    <p class="visually-hidden">{{ summary() }}</p>
    <ol>
      @for (column of columns(); track $index) {
        <li>
          @for (node of column; track node.id) {
            <button
              type="button"
              [attr.aria-pressed]="node.id === selected()"
              (click)="selected.set(node.id)"
            >
              {{ node.label }}
            </button>
          }
        </li>
      }
    </ol>
    <p class="detail" aria-live="polite">
      <strong>{{ current()?.label }}.</strong> {{ current()?.detail }}
    </p>
  `,
  styles: `
    :host {
      display: block;
      padding: clamp(1rem, 3vw, 2rem);
      border-radius: 28px;
      background: var(--mat-sys-surface-container);
    }
    ol {
      display: flex;
      align-items: stretch;
      gap: 2.5rem;
    }
    li {
      flex: 1 1 0;
      min-width: 0;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0.6rem;
      align-content: center;
      position: relative;
    }
    /* The arrow into each column after the first. */
    li + li::before {
      content: '';
      position: absolute;
      left: -2.1rem;
      top: calc(50% - 1px);
      width: 1.6rem;
      height: 2px;
      background: currentColor;
    }
    li + li::after {
      content: '';
      position: absolute;
      left: -1.05rem;
      top: calc(50% - 0.25rem);
      width: 0.5rem;
      height: 0.5rem;
      border: solid currentColor;
      border-width: 2px 2px 0 0;
      transform: rotate(45deg);
    }
    button {
      min-height: 3.5rem;
      padding: 0.7rem 0.9rem;
      border: 2px solid var(--mat-sys-outline);
      border-radius: 16px;
      background: var(--bg);
      font-weight: 600;
      font-size: 1rem;
      line-height: 1.3;
      cursor: pointer;
      transition:
        background-color 0.2s,
        border-radius 0.2s;
    }
    button:hover {
      background: var(--mat-sys-surface-container-highest);
    }
    button[aria-pressed='true'] {
      background: var(--field);
      color: var(--on-field);
      border-color: var(--on-field);
      border-radius: 26px;
    }
    .detail {
      margin-top: 1.4rem;
      min-height: 5rem;
    }
    @media (max-width: 760px) {
      ol {
        flex-direction: column;
      }
      li {
        flex: none;
      }
      li + li::before {
        left: 50%;
        top: -2.1rem;
        width: 2px;
        height: 1.6rem;
      }
      li + li::after {
        left: calc(50% - 0.2rem);
        top: -1.05rem;
        transform: rotate(135deg);
      }
    }
  `,
})
export class Diagram {
  readonly columns = input.required<DiagramNode[][]>();
  readonly summary = input.required<string>();

  protected readonly selected = linkedSignal(() => this.columns()[0][0].id);
  protected readonly current = computed(() =>
    this.columns()
      .flat()
      .find((node) => node.id === this.selected()),
  );
}
