import { Clipboard } from '@angular/cdk/clipboard';
import { Component, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { SITE } from '../../content/site';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon, MatButton, RouterLink],
  template: `
    <footer id="contact">
      <div class="wrap">
        <h2>Hiring for an event-driven team? Write to me.</h2>
        <p class="mail">
          <a [href]="'mailto:' + site.email">{{ site.email }}</a>
        </p>
        <div class="row">
          <button matButton="filled" type="button" (click)="copy()">
            <app-icon matButtonIcon [name]="copied() ? 'check' : 'copy'" />
            <span aria-live="polite">{{ copied() ? 'Copied' : 'Copy email' }}</span>
          </button>
          <a [href]="site.linkedin" rel="me">LinkedIn</a>
          <a [href]="site.github" rel="me">GitHub</a>
          <a routerLink="/resume">Resume</a>
          <a routerLink="/colophon">How this site is built</a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    footer {
      background: var(--deep);
      color: var(--on-deep);
      padding-block: clamp(3.5rem, 8vw, 6rem);
    }
    h2 {
      max-width: 18ch;
      font-size: clamp(2rem, 5vw, 3.25rem);
    }
    .mail {
      margin-block: 1.5rem 1.75rem;
      font-size: clamp(1.1rem, 3.2vw, 1.75rem);
      overflow-wrap: anywhere;
    }
    a {
      color: inherit;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 1.75rem;
    }
    .row a {
      padding-block: 0.65rem;
      font-weight: 600;
    }
    button {
      --mat-button-filled-container-color: var(--field);
      --mat-button-filled-label-text-color: var(--on-field);
      --mat-button-filled-state-layer-color: var(--on-field);
      --mat-button-filled-container-height: 3rem;
      --icon: 1.25rem;
    }
    :focus-visible {
      outline-color: var(--on-deep);
    }
    @media (max-width: 700px) {
      footer {
        padding-bottom: 8rem;
      }
    }
  `,
})
export class Footer {
  private readonly clipboard = inject(Clipboard);
  protected readonly site = SITE;
  protected readonly copied = signal(false);

  protected copy() {
    if (!this.clipboard.copy(this.site.email)) return;
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2500);
  }
}
