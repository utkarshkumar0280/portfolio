import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../../content/projects';
import { SITE, SKILLS } from '../../../content/site';
import { DraftNote } from '../../shared/draft-note';
import { Experience } from '../../shared/experience';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-resume',
  imports: [DraftNote, Experience, Icon, MatButton, RouterLink],
  template: `
    <article class="wrap band">
      <header>
        <h1>{{ site.name }}</h1>
        <p class="lede">{{ site.role }}. {{ site.pitch }}</p>
        <p class="links">
          <a [href]="'mailto:' + site.email">{{ site.email }}</a>
          <a [href]="site.linkedin">linkedin.com/in/utkarshkumar0280</a>
          <a [href]="site.github">github.com/utkarshkumar0280</a>
        </p>
        @if (canPrint()) {
          <button class="no-print" matButton="filled" type="button" (click)="print()">
            <app-icon matButtonIcon name="print" />Print or save as PDF
          </button>
        }
        <app-draft-note class="no-print">
          Your own resume PDF can replace the print button. The one from November has your phone
          number on it, so it is not linked here.
        </app-draft-note>
      </header>

      <section>
        <h2>Experience</h2>
        <app-experience />
      </section>

      <section>
        <h2>Skills</h2>
        <dl>
          @for (skill of skills; track skill.group) {
            <div>
              <dt>{{ skill.group }}</dt>
              <dd>{{ skill.items }}</dd>
            </div>
          }
        </dl>
      </section>

      <section>
        <h2>Projects</h2>
        <dl>
          @for (project of projects; track project.slug) {
            <div>
              <dt>
                <a [routerLink]="['/work', project.slug]">{{ project.name }}</a>
              </dt>
              <dd>{{ project.tagline }} {{ project.stack.join(', ') }}.</dd>
            </div>
          }
        </dl>
      </section>
    </article>
  `,
  styles: `
    article {
      display: grid;
      gap: clamp(2.5rem, 5vw, 4rem);
    }
    header {
      display: grid;
      gap: 1rem;
      justify-items: start;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 0 1.5rem;
    }
    .links a {
      padding-block: 0.5rem;
      overflow-wrap: anywhere;
    }
    button {
      --mat-button-filled-container-height: 3rem;
      --icon: 1.25rem;
    }
    h2 {
      margin-bottom: 1.25rem;
    }
    dl div {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
      gap: 0.25rem 2rem;
      padding-block: 0.8rem;
      border-top: 1px solid var(--mat-sys-outline-variant);
      break-inside: avoid;
    }
    dt {
      font-weight: 600;
    }
    @media (max-width: 700px) {
      dl div {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export default class Resume {
  protected readonly site = SITE;
  protected readonly skills = SKILLS;
  protected readonly projects = PROJECTS;
  /** Off inside an embedded preview, where browsers refuse to print. */
  protected readonly canPrint = signal(false);

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    afterNextRender(() => this.canPrint.set(window.self === window.top));
  }

  protected print() {
    window.print();
  }
}
