import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../content/types';
import { ProjectArt } from './project-art';

/** A large panel for one project. Its picture grows into the case study header. */
@Component({
  selector: 'app-project-tile',
  imports: [ProjectArt, RouterLink],
  host: { '[class]': 'project().tone', '[class.wide]': 'wide()' },
  template: `
    <app-project-art [project]="project()" [style.view-transition-name]="'art-' + project().slug" />
    <div class="text">
      <h3>
        <a [routerLink]="['/work', project().slug]">{{ project().name }}</a>
      </h3>
      <p class="tagline">{{ project().tagline }}</p>
      <p class="facts">{{ project().status }}. {{ project().stack.slice(0, 4).join(', ') }}.</p>
    </div>
  `,
  styles: `
    :host {
      position: relative;
      display: flex;
      flex-direction: column;
      min-width: 0;
      border-radius: 36px;
      overflow: hidden;
      isolation: isolate;
      transition: border-radius 0.35s cubic-bezier(0.3, 1.4, 0.5, 1);
    }
    :host:hover {
      border-radius: 60px;
    }
    :host.deep {
      background: var(--deep);
      color: var(--on-deep);
    }
    :host.pop {
      background: var(--pop);
      color: var(--on-pop);
    }
    :host.ink {
      background: var(--on-field);
      color: #fff;
    }
    app-project-art {
      height: clamp(12rem, 26vw, 19rem);
    }
    .text {
      display: grid;
      gap: 0.6rem;
      align-content: end;
      padding: clamp(1.4rem, 3vw, 2.25rem);
    }
    h3 {
      font-size: clamp(1.6rem, 3vw, 2.25rem);
      line-height: 1.08;
    }
    a {
      color: inherit;
      text-decoration: none;
    }
    a::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }
    :host:hover a {
      text-decoration: underline;
      text-decoration-thickness: 0.08em;
    }
    a:focus-visible {
      outline: none;
      text-decoration: underline;
    }
    :host:focus-within:has(:focus-visible) {
      outline: 4px solid var(--mat-sys-on-surface);
      outline-offset: 4px;
    }
    .tagline {
      font-size: 1.125rem;
      line-height: 1.45;
    }
    .facts {
      font-size: 0.9375rem;
    }
    /* One column: show the whole picture instead of cutting off its top. */
    @media (max-width: 700px) {
      app-project-art {
        height: auto;
        aspect-ratio: 640 / 440;
      }
    }
    @media (min-width: 860px) {
      :host.wide {
        display: grid;
        grid-template-columns: 5fr 7fr;
        min-height: 26rem;
      }
      :host.wide app-project-art {
        order: 2;
        height: 100%;
      }
    }
  `,
})
export class ProjectTile {
  readonly project = input.required<Project>();
  readonly wide = input(false);
}
