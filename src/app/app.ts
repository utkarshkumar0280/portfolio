import { Component, DOCUMENT, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, pairwise } from 'rxjs';
import { Footer } from './core/footer';
import { Header } from './core/header';

@Component({
  selector: 'app-root',
  imports: [Footer, Header, RouterOutlet],
  template: `
    <button type="button" class="skip" (click)="focusMain()">Skip to content</button>
    <app-header />
    <main #main tabindex="-1"><router-outlet /></main>
    <app-footer />
  `,
  styles: `
    .skip {
      position: fixed;
      z-index: 30;
      left: 1rem;
      top: -5rem;
      padding: 0.8rem 1.2rem;
      border: 0;
      border-radius: 99px;
      background: var(--on-field);
      color: var(--field);
      font-weight: 600;
    }
    .skip:focus {
      top: 0.6rem;
    }
    main {
      display: block;
      outline: none;
    }
  `,
})
export class App {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  private readonly document = inject(DOCUMENT);

  constructor() {
    // Moving to another page puts keyboard and screen reader focus at its start.
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        map((event) => event.urlAfterRedirects.split(/[?#]/)[0]),
        pairwise(),
        filter(([from, to]) => from !== to),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.focusMain());
  }

  protected focusMain() {
    if (this.document.defaultView) this.main().nativeElement.focus({ preventScroll: true });
  }
}
