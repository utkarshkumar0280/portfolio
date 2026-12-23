import { Component, computed, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { Icon } from '../../shared/icon';
import { allocate, rupees, toPaise } from './split';

@Component({
  selector: 'app-split-demo',
  imports: [Icon, MatIconButton],
  template: `
    <label for="split-total">Try it: a bill in rupees</label>
    <input
      id="split-total"
      type="text"
      inputmode="decimal"
      autocomplete="off"
      [value]="text()"
      [attr.aria-invalid]="total() === null"
      aria-describedby="split-help"
      (input)="text.set($any($event.target).value)"
    />
    <ul>
      @for (row of rows(); track row.id) {
        <li>
          <span class="name">{{ row.id }}</span>
          <span class="stepper">
            <button
              matIconButton
              type="button"
              [disabled]="row.weight === 0"
              [attr.aria-label]="'One share fewer for ' + row.id"
              (click)="change(row.id, -1)"
            >
              <app-icon name="minus" />
            </button>
            <span>{{ row.weight }} {{ row.weight === 1 ? 'share' : 'shares' }}</span>
            <button
              matIconButton
              type="button"
              [disabled]="row.weight === 5"
              [attr.aria-label]="'One share more for ' + row.id"
              (click)="change(row.id, 1)"
            >
              <app-icon name="plus" />
            </button>
          </span>
          <span class="amount">
            {{ row.amount }}
            @if (row.extra) {
              <span class="extra">+1 paisa</span>
            }
          </span>
          <span class="bar" aria-hidden="true"><span [style.width.%]="row.percent"></span></span>
        </li>
      }
    </ul>
    <p id="split-help" role="status">{{ summary() }}</p>
    <p class="muted small">
      Sample names. The rule is the one in the project, rewritten for this page.
    </p>
  `,
  styles: `
    :host {
      display: block;
      padding: clamp(1.25rem, 3vw, 2rem);
      border-radius: 28px;
      background: var(--mat-sys-surface-container);
    }
    label {
      display: block;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }
    input {
      width: min(16rem, 100%);
      min-height: 3.5rem;
      padding: 0 1.1rem;
      border: 2px solid var(--mat-sys-outline);
      border-radius: 16px;
      background: var(--bg);
      font-size: 1.5rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    input[aria-invalid='true'] {
      border-color: var(--mat-sys-error);
    }
    ul {
      display: grid;
      gap: 1rem;
      margin-block: 1.25rem;
    }
    li {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(9.5rem, auto);
      align-items: center;
      gap: 0.25rem 1rem;
    }
    .name {
      font-weight: 600;
    }
    .stepper {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }
    .stepper > span {
      min-width: 4.2rem;
      text-align: center;
    }
    .amount {
      text-align: right;
      font-size: 1.125rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .extra {
      display: inline-block;
      padding: 0.1rem 0.5rem;
      border-radius: 99px;
      background: var(--field);
      color: var(--on-field);
      font-size: 0.8125rem;
    }
    .bar {
      grid-column: 1 / -1;
      height: 0.75rem;
      border-radius: 99px;
      background: var(--mat-sys-surface-container-highest);
      overflow: hidden;
    }
    .bar span {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: light-dark(var(--deep), var(--field));
      transition: width 0.4s cubic-bezier(0.3, 1.2, 0.5, 1);
    }
    .small {
      margin-top: 0.5rem;
      font-size: 0.875rem;
    }
    @media (max-width: 560px) {
      li {
        grid-template-columns: minmax(0, 1fr) auto;
      }
      .stepper {
        grid-column: 1 / -1;
        grid-row: 2;
      }
    }
  `,
})
export class SplitDemo {
  protected readonly text = signal('100');
  private readonly weights = signal([
    { id: 'Asha', weight: 1 },
    { id: 'Kabir', weight: 1 },
    { id: 'Meera', weight: 1 },
  ]);

  protected readonly total = computed(() => toPaise(this.text()));
  protected readonly rows = computed(() => {
    const total = this.total() ?? 0;
    const people = this.weights();
    return allocate(total, people).map((share, i) => ({
      ...share,
      weight: people[i].weight,
      amount: rupees(share.paise),
      percent: total ? (share.paise / total) * 100 : 0,
    }));
  });
  protected readonly summary = computed(() => {
    const total = this.total();
    if (total === null) return 'Enter an amount like 100 or 33400.50.';
    if (this.weights().every((p) => p.weight === 0)) return 'Give at least one person a share.';
    const lucky = this.rows().filter((r) => r.extra).length;
    const extra =
      lucky === 0
        ? 'nothing was left over'
        : lucky === 1
          ? 'one paisa was left over'
          : `${lucky} paise were left over`;
    return `The shares add up to exactly ${rupees(total)}, and ${extra}.`;
  });

  protected change(id: string, by: number) {
    this.weights.update((people) =>
      people.map((p) =>
        p.id === id ? { ...p, weight: Math.min(5, Math.max(0, p.weight + by)) } : p,
      ),
    );
  }
}
