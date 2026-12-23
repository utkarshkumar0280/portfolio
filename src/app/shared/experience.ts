import { Component } from '@angular/core';
import { EDUCATION, JOBS } from '../../content/site';
import { DraftNote } from './draft-note';

/** Jobs and education, used on the home page and the resume. */
@Component({
  selector: 'app-experience',
  imports: [DraftNote],
  template: `
    @for (job of jobs; track job.company) {
      <article>
        <div class="when">
          <p>{{ job.dates }}</p>
          <p class="muted">{{ job.place }}</p>
        </div>
        <div class="what">
          <h3>{{ job.company }}</h3>
          <p class="title">{{ job.title }}. {{ job.summary }}</p>
          <ul class="bullets">
            @for (point of job.points; track point) {
              <li>{{ point }}</li>
            }
          </ul>
          @if (job.needs) {
            <app-draft-note>{{ job.needs }}</app-draft-note>
          }
        </div>
      </article>
    }
    <article>
      <div class="when">
        <p>{{ education.dates }}</p>
      </div>
      <div class="what">
        <h3>{{ education.school }}</h3>
        <p class="title">{{ education.degree }}</p>
      </div>
    </article>
  `,
  styles: `
    article {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
      gap: 0.5rem 2rem;
      padding-block: 1.75rem;
      border-top: 2px solid var(--mat-sys-on-surface);
      break-inside: avoid;
    }
    .when {
      font-weight: 600;
    }
    .when .muted {
      font-weight: 400;
    }
    .what {
      display: grid;
      gap: 0.9rem;
    }
    h3 {
      font-size: 1.5rem;
    }
    .title {
      font-size: 1.125rem;
    }
    @media (max-width: 700px) {
      article {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class Experience {
  protected readonly jobs = JOBS;
  protected readonly education = EDUCATION;
}
