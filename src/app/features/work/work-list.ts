import { Component, computed, inject, input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { Router } from '@angular/router';
import { PROJECTS } from '../../../content/projects';
import { ProjectTile } from '../../shared/project-tile';

@Component({
  selector: 'app-work-list',
  imports: [MatChipsModule, ProjectTile],
  template: `
    <section class="wrap band">
      <h1>Work</h1>
      <p class="lede">Projects with public code, and the decisions behind each one.</p>
      <mat-chip-listbox
        aria-label="Filter by tool"
        [value]="active()"
        (change)="filter($event.value)"
      >
        @for (tool of tools; track tool) {
          <mat-chip-option [value]="tool">{{ tool }}</mat-chip-option>
        }
      </mat-chip-listbox>
      <p class="visually-hidden" role="status">
        {{ shown().length }} of {{ total }} projects shown
      </p>
      <h2 class="visually-hidden">Projects</h2>
      <div class="tiles">
        @for (project of shown(); track project.slug) {
          <app-project-tile
            [project]="project"
            [wide]="$first && shown().length % 2 === 1"
            [class.alone]="$first && shown().length % 2 === 1"
          />
        }
      </div>
    </section>
  `,
  styles: `
    .lede {
      margin-block: 1rem 1.5rem;
    }
    mat-chip-listbox {
      display: block;
      --mat-chip-container-height: 2.75rem;
      --mat-chip-container-shape-radius: 99px;
      --mat-chip-label-text-size: 1rem;
      --mat-chip-elevated-selected-container-color: var(--field);
      --mat-chip-selected-label-text-color: var(--on-field);
      --mat-chip-with-icon-selected-icon-color: var(--on-field);
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: clamp(1rem, 2vw, 1.5rem);
      margin-top: 1.75rem;
    }
    .alone {
      grid-column: 1 / -1;
    }
    @media (max-width: 700px) {
      .tiles {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export default class WorkList {
  private readonly router = inject(Router);

  /** From the address: /work?tool=Angular, so a filtered view can be shared. */
  readonly tool = input<string>();

  protected readonly tools = [...new Set(PROJECTS.flatMap((p) => p.filters))];
  protected readonly total = PROJECTS.length;
  protected readonly active = computed(() => this.tools.find((tool) => tool === this.tool()));
  protected readonly shown = computed(() => {
    const tool = this.active();
    return tool ? PROJECTS.filter((p) => p.filters.includes(tool)) : PROJECTS;
  });

  protected filter(tool: string | undefined) {
    this.router.navigate([], { queryParams: { tool: tool ?? null }, replaceUrl: true });
  }
}
