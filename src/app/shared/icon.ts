import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const PATHS = {
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21',
  palette:
    'M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.5-1.2-1.7-1.2-3 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.3 17 3 12 3ZM7.5 11.5v.01M10 7.5v.01M14.5 7.5v.01M17 11v.01',
  home: 'M4 11 12 4l8 7v9h-5.5v-6h-5v6H4Z',
  work: 'M4 8h16v11H4ZM9 8V5h6v3M4 13h16',
  resume: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  mail: 'M3.5 6h17v12h-17ZM4 7l8 6 8-6',
  copy: 'M9 9h11v11H9ZM5 15H4V4h11v1',
  check: 'M5 12.5 10 17 19 7',
  pause: 'M9 5v14M15 5v14',
  play: 'M8 5v14l11-7Z',
  out: 'M8 5h11v11M19 5 6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M18 6 6 18',
  print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7Z',
} as const;

export type IconName = keyof typeof PATHS;

/** Line icons as inline SVG, so there is no icon font to download. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      focusable="false"
    >
      <path [attr.d]="path()" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }
    svg {
      width: var(--icon, 1.5rem);
      height: var(--icon, 1.5rem);
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly path = computed(() => PATHS[this.name()]);
}
