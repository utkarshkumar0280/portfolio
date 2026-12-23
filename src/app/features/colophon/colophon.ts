import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Diagram } from '../../shared/diagram';
import { DiagramNode } from '../../../content/types';

@Component({
  selector: 'app-colophon',
  imports: [Diagram, RouterLink],
  template: `
    <article class="wrap band">
      <h1>How this site is built</h1>
      <p class="lede">
        Angular 22 and Angular Material, written to plain HTML at build time. There is no server
        behind it.
      </p>

      <app-diagram
        [columns]="diagram"
        summary="Typed content and Angular components go through the build, which writes one HTML page per address to a static host."
      />

      <section>
        <h2>Choices</h2>
        <dl>
          @for (choice of choices; track choice.title) {
            <div>
              <dt>{{ choice.title }}</dt>
              <dd>{{ choice.text }}</dd>
            </div>
          }
        </dl>
      </section>

      <section>
        <h2>For everyone</h2>
        <ul class="bullets">
          @for (item of access; track item) {
            <li>{{ item }}</li>
          }
        </ul>
      </section>

      <p>
        The event stream on the <a routerLink="/">home page</a> is a small model of a Kafka topic.
        The key picks the partition, so events with one key are always read in order.
      </p>
      <p class="muted">Set in Anybody and Instrument Sans, both under the SIL Open Font License.</p>
    </article>
  `,
  styles: `
    article {
      display: grid;
      gap: clamp(1.75rem, 4vw, 3rem);
    }
    h2 {
      margin-bottom: 1.25rem;
    }
    dl div {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
      gap: 0.25rem 2rem;
      padding-block: 0.9rem;
      border-top: 1px solid var(--mat-sys-outline-variant);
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
export default class Colophon {
  protected readonly diagram: DiagramNode[][] = [
    [
      {
        id: 'content',
        label: 'Typed content',
        detail:
          'Projects are TypeScript objects. A missing field fails the build, and a new project gets its own page.',
      },
      {
        id: 'components',
        label: 'Angular components',
        detail: 'Standalone components with signals. Each page is its own lazy-loaded file.',
      },
    ],
    [
      {
        id: 'build',
        label: 'ng build',
        detail:
          'Prerenders every address to HTML, with size budgets that fail the build when the code grows too much.',
      },
    ],
    [
      {
        id: 'host',
        label: 'Static host',
        detail:
          'Serves files only. The text is readable before any script runs, then Angular takes over the same page.',
      },
    ],
  ];

  protected readonly choices = [
    {
      title: 'Signals, no zone.js',
      text: 'Only what changed is redrawn. The event stream and the bill splitter are plain functions with signals around them, so they are easy to test.',
    },
    {
      title: 'No state library',
      text: 'The site has no shared data that changes, so a store would only add code. One small service holds the look.',
    },
    {
      title: 'Material 3 tokens',
      text: 'Four colour themes come from four seed colours. Every component reads the same tokens, so one attribute recolours the page.',
    },
    {
      title: 'Loaded when needed',
      text: 'Search downloads the first time it is opened, and the bill splitter when it scrolls into view.',
    },
    {
      title: 'Page transitions',
      text: 'A project picture grows into the header of its case study, using the browser’s own view transitions.',
    },
  ];

  protected readonly access = [
    'Every control works from the keyboard, and focus is always visible.',
    'Motion stops when your system asks for less of it, or with the switch in the Appearance panel.',
    'Diagrams are real buttons with a text description, not pictures.',
    'Automated accessibility checks run on every page as part of the tests.',
  ];
}
