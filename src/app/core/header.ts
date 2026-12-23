import { Component, Injector, inject, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE } from '../../content/site';
import { Icon, IconName } from '../shared/icon';

@Component({
  selector: 'app-header',
  imports: [Icon, MatIconButton, RouterLink, RouterLinkActive],
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
    <header>
      <div class="wrap bar">
        <a
          class="brand"
          routerLink="/"
          routerLinkActive="home"
          [routerLinkActiveOptions]="{ exact: true }"
          [attr.aria-label]="site.name + ', home'"
        >
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M18 14v20a14 14 0 0 0 28 0V14" />
          </svg>
          <span>{{ site.name }}</span>
        </a>
        <nav class="top" aria-label="Main">
          @for (link of links; track link.path) {
            <a [routerLink]="link.path" routerLinkActive="on" ariaCurrentWhenActive="page">{{
              link.label
            }}</a>
          }
        </nav>
        <button
          matIconButton
          type="button"
          aria-label="Search this site"
          aria-keyshortcuts="Control+K Meta+K"
          (click)="search()"
        >
          <app-icon name="search" />
        </button>
        <button
          matIconButton
          type="button"
          aria-label="Change appearance"
          aria-haspopup="dialog"
          [attr.aria-expanded]="looks()"
          (click)="appearance($any($event.currentTarget))"
        >
          <app-icon name="palette" />
        </button>
      </div>
    </header>
    <nav class="bottom" aria-label="Main">
      <a
        routerLink="/"
        routerLinkActive="on"
        [routerLinkActiveOptions]="{ exact: true }"
        ariaCurrentWhenActive="page"
      >
        <span class="pill"><app-icon name="home" /></span>Home
      </a>
      @for (link of links; track link.path) {
        <a [routerLink]="link.path" routerLinkActive="on" ariaCurrentWhenActive="page">
          <span class="pill"><app-icon [name]="link.icon" /></span>{{ link.label }}
        </a>
      }
    </nav>
  `,
  styles: `
    :host {
      display: contents;
    }
    header {
      position: sticky;
      top: 0;
      z-index: 10;
      background: var(--field);
      color: var(--on-field);
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      min-height: 4rem;
    }
    .brand {
      margin-right: auto;
      font: 780 1.125rem/1 var(--display);
      font-stretch: 112%;
      color: inherit;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      min-height: 3rem;
      white-space: nowrap;
    }
    .brand svg {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 30%;
      background: var(--on-field);
      fill: none;
      stroke: var(--field);
      stroke-width: 9;
      stroke-linecap: round;
    }
    /* The home page opens with the name in large type, so the bar keeps to the mark. */
    .brand.home span {
      display: none;
    }
    .top {
      display: flex;
      gap: 0.25rem;
      margin-right: 0.5rem;
    }
    .top a {
      padding: 0.6rem 1rem;
      border-radius: 99px;
      color: inherit;
      font-weight: 600;
      text-decoration: none;
    }
    .top a:hover {
      background: rgb(from var(--on-field) r g b / 0.1);
    }
    .top a.on {
      background: var(--on-field);
      color: var(--field);
    }
    button {
      --mat-icon-button-icon-color: var(--on-field);
      --mat-icon-button-state-layer-color: var(--on-field);
    }
    :focus-visible {
      outline-color: var(--on-field);
    }
    .bottom {
      display: none;
    }
    @media (max-width: 700px) {
      .top {
        display: none;
      }
      .bottom {
        position: fixed;
        inset: auto 0 0;
        z-index: 10;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 0.5rem 0.5rem calc(0.5rem + env(safe-area-inset-bottom, 0px));
        background: var(--mat-sys-surface-container);
      }
      .bottom a {
        display: grid;
        justify-items: center;
        gap: 0.2rem;
        color: var(--mat-sys-on-surface-variant);
        font-size: 0.8125rem;
        font-weight: 600;
        line-height: 1.2;
        text-decoration: none;
      }
      .pill {
        display: grid;
        place-items: center;
        width: 4rem;
        height: 2rem;
        border-radius: 99px;
        transition: background-color 0.2s;
      }
      .bottom a.on {
        color: var(--mat-sys-on-surface);
      }
      .bottom a.on .pill {
        background: var(--field);
        color: var(--on-field);
      }
      .bottom :focus-visible {
        outline-color: var(--mat-sys-on-surface);
      }
    }
  `,
})
export class Header {
  private readonly injector = inject(Injector);
  protected readonly site = SITE;
  protected readonly looks = signal(false);
  protected readonly links: { path: string; label: string; icon: IconName }[] = [
    { path: '/work', label: 'Work', icon: 'work' },
    { path: '/resume', label: 'Resume', icon: 'resume' },
  ];

  protected onKey(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.search();
    }
  }

  // Dialogs and overlays are the heaviest Material parts, so both open from
  // their own files, downloaded on first use.
  protected async search() {
    const { openCommandPalette } = await import('./command-palette');
    openCommandPalette(this.injector);
  }

  protected async appearance(origin: HTMLElement) {
    if (this.looks()) return;
    this.looks.set(true);
    const { openAppearancePanel } = await import('./appearance-panel');
    openAppearancePanel(this.injector, origin, () => this.looks.set(false));
  }
}
